import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { SafeHtmlPipe } from 'app/shared/pipes/safe-html.pipe';
import { CORRESPONDENCE_MODAL_PROVIDERS } from 'app/features/correspondence/_shared/application/correspondence-modal.providers';
import {
  CorrespondenceModalComponent,
  CorrespondenceModalData,
  EmailPrefillData,
} from 'app/features/correspondence/_shared/presentation/components/correspondence-modal/correspondence-modal.component';
import { EmailAttachment } from '../../../domain/entities/email-attachment.entity';
import { Email } from '../../../domain/entities/email.entity';
import { EmailInboxFacade } from '../../../application/facades/email-inbox.facade';

/** Delay entre reintentos de carga de adjuntos (ms). */
const ATTACHMENT_RETRY_DELAY_MS = 4_000;

@Component({
  standalone: true,
  selector: 'app-email-detail-modal',
  templateUrl: './email-detail-modal.component.html',
  styleUrl: './email-detail-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, SafeHtmlPipe, MatDialogModule],
})
export class EmailDetailModalComponent implements OnInit, OnDestroy {
  readonly email                 = inject<Email>(MAT_DIALOG_DATA);
  private readonly dialogRef     = inject(MatDialogRef<EmailDetailModalComponent>);
  private readonly facade        = inject(EmailInboxFacade);
  private readonly notifications = inject(NotificationService);
  private readonly matDialog     = inject(MatDialog);
  private readonly injector      = inject(Injector);

  attachments        = signal<EmailAttachment[]>([]);
  loadingAttachments = signal<boolean>(false);
  attachmentAttempt  = signal<number>(0);
  attachmentFailed   = signal<boolean>(false);

  /** true = marcado como leído, false = no leído */
  markedAsRead    = signal<boolean>(false);
  toggling        = signal<boolean>(false);
  creatingRadicado = signal<boolean>(false);

  /** Bandera que detiene el bucle de reintentos cuando el modal se cierra. */
  private closed = false;

  ngOnInit(): void {
    if (this.email.hasAttachments) {
      this.startLoadingAttachments();
    }
  }

  ngOnDestroy(): void {
    this.closed = true;
  }

  /**
   * Inicia el bucle de carga de adjuntos.
   * Reintenta indefinidamente cada ATTACHMENT_RETRY_DELAY_MS ms
   * hasta tener éxito o hasta que el modal sea cerrado (ngOnDestroy).
   */
  private async startLoadingAttachments(): Promise<void> {
    while (!this.closed) {
      this.loadingAttachments.set(true);
      this.attachmentFailed.set(false);

      try {
        const result = await this.facade.getAttachments(this.email.id);

        if (this.closed) return; // modal fue cerrado durante el await

        this.attachments.set(result);
        this.loadingAttachments.set(false);
        this.attachmentAttempt.set(0);
        return; // éxito → salir del bucle
      } catch {
        if (this.closed) return;

        this.attachmentFailed.set(true);
        this.loadingAttachments.set(false);
        this.attachmentAttempt.update((n) => n + 1);

        // Esperar antes del siguiente intento, pero salir si el modal se cierra
        await this.wait(ATTACHMENT_RETRY_DELAY_MS);
      }
    }
  }

  /** Promesa que espera `ms` milisegundos. */
  private wait(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Alterna entre leído / no leído.
   * Acción silenciosa desde el modal (sin notificación de éxito).
   * Solo notifica en caso de error.
   */
  async toggleReadStatus(): Promise<void> {
    if (this.toggling()) return;

    const willMarkAsRead = !this.markedAsRead();
    this.toggling.set(true);

    try {
      const success = willMarkAsRead
        ? await this.facade.markAsRead(this.email.id)
        : await this.facade.markAsUnread(this.email.id);

      if (success) {
        this.markedAsRead.set(willMarkAsRead);
      } else {
        this.notifications.show({
          type:    'error',
          message: willMarkAsRead
            ? 'features.correspondence.inbox.markReadError'
            : 'features.correspondence.inbox.markUnreadError',
        });
      }
    } catch (error: any) {
      this.notifications.show({
        type:    'error',
        message: willMarkAsRead
          ? 'features.correspondence.inbox.markReadError'
          : 'features.correspondence.inbox.markUnreadError',
        detail:  extractHttpError(error),
      });
    } finally {
      this.toggling.set(false);
    }
  }

  async openAttachment(attachment: EmailAttachment): Promise<void> {
    try {
      const blob = await this.facade.downloadAttachment(this.email.id, attachment.id);
      const url  = URL.createObjectURL(blob);
      window.open(url, '_blank');
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch (error: any) {
      this.notifications.show({
        type:    'error',
        message: 'features.correspondence.inbox.downloadError',
        detail:  extractHttpError(error),
      });
    }
  }

  async downloadAttachment(attachment: EmailAttachment): Promise<void> {
    try {
      const blob    = await this.facade.downloadAttachment(this.email.id, attachment.id);
      const url     = URL.createObjectURL(blob);
      const link    = document.createElement('a');
      link.href     = url;
      link.download = attachment.name;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error: any) {
      this.notifications.show({
        type:    'error',
        message: 'features.correspondence.inbox.downloadError',
        detail:  extractHttpError(error),
      });
    }
  }

  formatSize(bytes: number): string {
    return (bytes / 1_048_576).toFixed(2) + ' MB';
  }

  getFileIcon(contentType: string): string {
    if (contentType.includes('pdf'))                                        return '📄';
    if (contentType.includes('image'))                                      return '🖼️';
    if (contentType.includes('word') || contentType.includes('document'))   return '📝';
    if (contentType.includes('excel') || contentType.includes('sheet'))     return '📊';
    if (contentType.includes('zip')   || contentType.includes('compressed')) return '🗜️';
    return '📎';
  }

  close(): void {
    this.dialogRef.close({ markedAsRead: this.markedAsRead(), id: this.email.id });
  }

  async createRadicado(): Promise<void> {
    if (this.creatingRadicado()) return;
    this.creatingRadicado.set(true);

    let emlFile: File | undefined;
    try {
      const blob = await this.facade.downloadEml(this.email.id);
      const safeName = this.email.subject.replace(/[^a-z0-9\-_. ]/gi, '_').slice(0, 100);
      emlFile = new File([blob], `${safeName}.eml`, { type: 'message/rfc822' });
    } catch {
      // Open modal anyway — EML will not be attached
    } finally {
      this.creatingRadicado.set(false);
    }

    const childInjector = Injector.create({
      providers: CORRESPONDENCE_MODAL_PROVIDERS,
      parent: this.injector,
    });

    const emailPrefill: EmailPrefillData = {
      subject:  this.email.subject,
      body:     this.email.body,
      fromName: this.email.fromName,
      from:     this.email.from,
      emailId:  this.email.id,
      emlFile,
    };

    const ref = this.matDialog.open<CorrespondenceModalComponent, CorrespondenceModalData>(
      CorrespondenceModalComponent,
      {
        data: { mode: 'create', fromEmail: true, emailPrefill },
        injector: childInjector,
        width: '90vw',
        maxWidth: '900px',
        maxHeight: '85vh',
        panelClass: 'custom-dialog',
        disableClose: true,
      },
    );

    const result = await firstValueFrom(ref.afterClosed());
    if (result) {
      this.markedAsRead.set(true);
      try {
        await this.facade.markAsRead(this.email.id);
      } catch {
        // Silent — UI already reflects read state
      }
    }
  }
}
