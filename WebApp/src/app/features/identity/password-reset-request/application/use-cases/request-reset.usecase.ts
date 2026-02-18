import { Injectable, inject } from '@angular/core';
import { PasswordResetRepository } from '../../domain/repositories/password-reset.repository';

@Injectable()
export class RequestPasswordResetUseCase {
  private repo = inject(PasswordResetRepository);

  execute(email: string): Promise<void> {
    return this.repo.request(email);
  }
}
