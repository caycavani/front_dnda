import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { SafeHtmlPipe } from 'app/shared/pipes/safe-html.pipe';
import { EmailAttachment } from '../../../domain/entities/email-attachment.entity';
import { Email } from '../../../domain/entities/email.entity';
import { EmailInboxFacade } from '../../../application/facades/email-inbox.facade';

@Component({
  standalone: true,
  selector: 'app-email-detail-modal',
  templateUrl: './email-detail-modal.component.html',
  styleUrl: './email-detail-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, SafeHtmlPipe, MatDialogModule],
})
export class EmailDetailModalComponent implements OnInit {
  readonly email                   = inject<Email>(MAT_DIALOG_DATA);
  private readonly dialogRef       = inject(MatDialogRef<EmailDetailModalComponent>);
  private readonly facade          = inject(EmailInboxFacade);
  private readonly notifications   = inject(NotificationService);

  attachments        = signal<EmailAttachment[]>([]);
  loadingAttachments = signal<boolean>(false);
  /** true = marcado como leído, false = no leído */
  markedAsRead       = signal<boolean>(false);
  toggling           = signal<boolean>(false);

  ngOnInit(): void {
    if (this.email.hasAttachments) {
      this.loadAttachments();
    }
  }

  private async loadAttachments(): Promise<void> {
    this.loadingAttachments.set(true);
    try {
      const result = await this.facade.getAttachments(this.email.id);
      this.attachments.set(result);
    } catch (error: any) {
      this.notifications.show({
        type:    'error',
        message: 'features.correspondence.inbox.attachmentsError',
        detail:  extractHttpError(error),
      });
    } finally {
      this.loadingAttachments.set(false);
    }
  }

  /**
   * Alterna entre leído / no leído.
   * No muestra alerta de éxito (acción silenciosa desde el modal).
   * Solo notifica si hay error.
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
    if (contentType.includes('pdf'))   return '📄';
    if (contentType.includes('image')) return '🖼️';
    if (contentType.includes('word') || contentType.includes('document')) return '📝';
    if (contentType.includes('excel') || contentType.includes('sheet'))   return '📊';
    if (contentType.includes('zip') || contentType.includes('compressed')) return '🗜️';
    return '📎';
  }

  close(): void {
    this.dialogRef.close({ markedAsRead: this.markedAsRead(), id: this.email.id });
  }

  // TODO: implementar creación de radicado desde correo
  createRadicado(): void {}
}
