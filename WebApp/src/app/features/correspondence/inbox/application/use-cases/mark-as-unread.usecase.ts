import { inject, Injectable } from '@angular/core';
import { EmailRepository } from '../../domain/repositories/email.repository';

@Injectable()
export class MarkAsUnreadUseCase {
  private readonly repository = inject(EmailRepository);

  execute(messageId: string): Promise<boolean> {
    return this.repository.markAsUnread(messageId);
  }
}
