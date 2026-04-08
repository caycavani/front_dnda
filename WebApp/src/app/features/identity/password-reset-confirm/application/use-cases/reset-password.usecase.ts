import { Injectable, inject } from '@angular/core';
import { PasswordResetConfirmRepository } from '../../domain/repositories/password-reset-confirm.repository';

@Injectable({ providedIn: 'root' })
export class ResetPasswordUseCase {
  private readonly repo = inject(PasswordResetConfirmRepository);

  execute(token: string, newPassword: string, confirmPassword: string): Promise<void> {
    return this.repo.reset(token, newPassword, confirmPassword);
  }
}
