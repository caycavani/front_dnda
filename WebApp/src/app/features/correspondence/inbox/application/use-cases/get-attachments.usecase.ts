import { inject, Injectable } from '@angular/core';
import { EmailAttachment } from '../../domain/entities/email-attachment.entity';
import { EmailRepository } from '../../domain/repositories/email.repository';

@Injectable()
export class GetAttachmentsUseCase {
  private readonly repository = inject(EmailRepository);

  execute(messageId: string): Promise<EmailAttachment[]> {
    return this.repository.getAttachments(messageId);
  }
}
