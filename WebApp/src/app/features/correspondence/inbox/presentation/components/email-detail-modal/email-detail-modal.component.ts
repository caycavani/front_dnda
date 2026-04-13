import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  OnInit,
  signal,
} from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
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
  imports: [DatePipe, NgClass, SafeHtmlPipe],
})
export class EmailDetailModalComponent implements OnInit {
  readonly email                  = inject<Email>(MAT_DIALOG_DATA);
  private readonly dialogRef      = inject(MatDialogRef<EmailDetailModalComponent>);
  private readonly facade         = inject(EmailInboxFacade);
  private readonly notifications  = inject(NotificationService);

  attachments      = signal<EmailAttachment[]>([]);
  loadingAttachments = signal<boolean>(false);
  markedAsRead     = signal<boolean>(false);
  markingRead      = signal<boolean>(false);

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

  async onMarkAsReadChange(checked: boolean): Promise<void> {
    if (!checked) return;

    this.markingRead.set(true);
    try {
      const success = await this.facade.markAsRead(this.email.id);
      if (success) {
        this.markedAsRead.set(true);
        this.notifications.show({
          type:    'success',
          message: 'features.correspondence.inbox.markReadSuccess',
        });
      } else {
        this.markedAsRead.set(false);
        this.notifications.show({
          type:    'error',
          message: 'features.correspondence.inbox.markReadError',
        });
      }
    } catch (error: any) {
      this.markedAsRead.set(false);
      this.notifications.show({
        type:    'error',
        message: 'features.correspondence.inbox.markReadError',
        detail:  extractHttpError(error),
      });
    } finally {
      this.markingRead.set(false);
    }
  }

  async openAttachment(attachment: EmailAttachment): Promise<void> {
    try {
      const blob = await this.facade.downloadAttachment(this.email.id, attachment.id);
      const url  = URL.createObjectURL(blob);
      window.open(url, '_blank');
      // Revoke after a short delay to allow the browser tab to load the content
      setTimeout(() => URL.revokeObjectURL(url), 10000);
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
      const blob  = await this.facade.downloadAttachment(this.email.id, attachment.id);
      const url   = URL.createObjectURL(blob);
      const link  = document.createElement('a');
      link.href   = url;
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
    return (bytes / 1048576).toFixed(2) + ' MB';
  }

  close(): void {
    this.dialogRef.close({ markedAsRead: this.markedAsRead(), id: this.email.id });
  }

  // TODO: implementar creación de radicado desde correo
  createRadicado(): void {}
}
