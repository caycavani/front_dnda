import { inject, Injectable } from '@angular/core';
import { EmailRepository } from '../../domain/repositories/email.repository';

@Injectable()
export class DownloadEmlUseCase {
  private readonly repository = inject(EmailRepository);

  execute(messageId: string): Promise<Blob> {
    return this.repository.downloadEml(messageId);
  }
}
