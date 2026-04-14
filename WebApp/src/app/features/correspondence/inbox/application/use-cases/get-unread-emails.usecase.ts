import { inject, Injectable } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Email } from '../../domain/entities/email.entity';
import { EmailQueryRequest, EmailRepository } from '../../domain/repositories/email.repository';

@Injectable()
export class GetUnreadEmailsUseCase {
  private readonly repository = inject(EmailRepository);

  execute(query: EmailQueryRequest): Promise<Page<Email>> {
    return this.repository.getUnreadEmails(query);
  }
}
