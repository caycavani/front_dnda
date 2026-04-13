import { inject, Injectable } from '@angular/core';
import { EmailRepository } from '../../domain/repositories/email.repository';

@Injectable()
export class DownloadAttachmentUseCase {
  private readonly repository = inject(EmailRepository);

  execute(messageId: string, attachmentId: string): Promise<Blob> {
    return this.repository.downloadAttachment(messageId, attachmentId);
  }
}
