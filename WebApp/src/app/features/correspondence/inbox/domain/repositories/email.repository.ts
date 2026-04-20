import { Page } from 'app/shared/domain/page';
import { EmailAttachment } from '../entities/email-attachment.entity';
import { Email } from '../entities/email.entity';

export interface EmailQueryRequest {
  startDate?:  Date | null;
  endDate?:    Date | null;
  pageNumber:  number;
  pageSize:    number;
}

export abstract class EmailRepository {
  abstract getUnreadEmails(query: EmailQueryRequest): Promise<Page<Email>>;
  abstract getAttachments(messageId: string): Promise<EmailAttachment[]>;
  abstract markAsRead(messageId: string): Promise<boolean>;
  abstract markAsUnread(messageId: string): Promise<boolean>;
  abstract downloadAttachment(messageId: string, attachmentId: string): Promise<Blob>;
  abstract downloadEml(messageId: string): Promise<Blob>;
}
