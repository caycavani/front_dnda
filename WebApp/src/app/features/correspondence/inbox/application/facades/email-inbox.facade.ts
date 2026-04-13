import { inject, Injectable } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { EmailAttachment } from '../../domain/entities/email-attachment.entity';
import { Email } from '../../domain/entities/email.entity';
import { EmailQueryRequest } from '../../domain/repositories/email.repository';
import { DownloadAttachmentUseCase } from '../use-cases/download-attachment.usecase';
import { GetAttachmentsUseCase } from '../use-cases/get-attachments.usecase';
import { GetUnreadEmailsUseCase } from '../use-cases/get-unread-emails.usecase';
import { MarkAsReadUseCase } from '../use-cases/mark-as-read.usecase';

@Injectable()
export class EmailInboxFacade {
  private readonly getUnreadEmailsUseCase    = inject(GetUnreadEmailsUseCase);
  private readonly getAttachmentsUseCase     = inject(GetAttachmentsUseCase);
  private readonly markAsReadUseCase         = inject(MarkAsReadUseCase);
  private readonly downloadAttachmentUseCase = inject(DownloadAttachmentUseCase);

  getUnreadEmails(query: EmailQueryRequest): Promise<Page<Email>> {
    return this.getUnreadEmailsUseCase.execute(query);
  }

  getAttachments(messageId: string): Promise<EmailAttachment[]> {
    return this.getAttachmentsUseCase.execute(messageId);
  }

  markAsRead(messageId: string): Promise<boolean> {
    return this.markAsReadUseCase.execute(messageId);
  }

  downloadAttachment(messageId: string, attachmentId: string): Promise<Blob> {
    return this.downloadAttachmentUseCase.execute(messageId, attachmentId);
  }
}
