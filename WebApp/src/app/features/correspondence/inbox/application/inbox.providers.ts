import { Provider } from '@angular/core';
import { EmailRepository } from '../domain/repositories/email.repository';
import { EmailHttpRepository } from '../infrastructure/repositories/email-http.repository';
import { DownloadAttachmentUseCase } from './use-cases/download-attachment.usecase';
import { DownloadEmlUseCase } from './use-cases/download-eml.usecase';
import { GetAttachmentsUseCase } from './use-cases/get-attachments.usecase';
import { GetUnreadEmailsUseCase } from './use-cases/get-unread-emails.usecase';
import { MarkAsReadUseCase } from './use-cases/mark-as-read.usecase';
import { MarkAsUnreadUseCase } from './use-cases/mark-as-unread.usecase';
import { EmailInboxFacade } from './facades/email-inbox.facade';
import { EmailInboxViewModel } from './view-models/email-inbox.viewmodel';

export const INBOX_PROVIDERS: Provider[] = [
  // 1. Repository: maps domain interface to HTTP implementation
  { provide: EmailRepository, useClass: EmailHttpRepository },

  // 2. Use cases
  GetUnreadEmailsUseCase,
  GetAttachmentsUseCase,
  MarkAsReadUseCase,
  MarkAsUnreadUseCase,
  DownloadAttachmentUseCase,
  DownloadEmlUseCase,

  // 3. Facade: public API for the feature
  EmailInboxFacade,

  // 4. ViewModel: local state per Page instance
  EmailInboxViewModel,
];
