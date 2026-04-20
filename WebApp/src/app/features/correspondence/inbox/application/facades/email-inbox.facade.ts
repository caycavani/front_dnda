import { inject, Injectable } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { EmailAttachment } from '../../domain/entities/email-attachment.entity';
import { Email } from '../../domain/entities/email.entity';
import { EmailQueryRequest } from '../../domain/repositories/email.repository';
import { DownloadAttachmentUseCase } from '../use-cases/download-attachment.usecase';
import { DownloadEmlUseCase } from '../use-cases/download-eml.usecase';
import { GetAttachmentsUseCase } from '../use-cases/get-attachments.usecase';
import { GetUnreadEmailsUseCase } from '../use-cases/get-unread-emails.usecase';
import { MarkAsReadUseCase } from '../use-cases/mark-as-read.usecase';
import { MarkAsUnreadUseCase } from '../use-cases/mark-as-unread.usecase';

@Injectable()
export class EmailInboxFacade {
  private readonly getUnreadEmailsUseCase    = inject(GetUnreadEmailsUseCase);
  private readonly getAttachmentsUseCase     = inject(GetAttachmentsUseCase);
  private readonly markAsReadUseCase         = inject(MarkAsReadUseCase);
  private readonly markAsUnreadUseCase       = inject(MarkAsUnreadUseCase);
  private readonly downloadAttachmentUseCase = inject(DownloadAttachmentUseCase);
  private readonly downloadEmlUseCase        = inject(DownloadEmlUseCase);

  getUnreadEmails(query: EmailQueryRequest): Promise<Page<Email>> {
    return this.getUnreadEmailsUseCase.execute(query);
  }

  getAttachments(messageId: string): Promise<EmailAttachment[]> {
    return this.getAttachmentsUseCase.execute(messageId);
  }

  markAsRead(messageId: string): Promise<boolean> {
    return this.markAsReadUseCase.execute(messageId);
  }

  markAsUnread(messageId: string): Promise<boolean> {
    return this.markAsUnreadUseCase.execute(messageId);
  }

  downloadAttachment(messageId: string, attachmentId: string): Promise<Blob> {
    return this.downloadAttachmentUseCase.execute(messageId, attachmentId);
  }

  downloadEml(messageId: string): Promise<Blob> {
    return this.downloadEmlUseCase.execute(messageId);
  }
}
