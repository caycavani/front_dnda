import { Injectable, inject } from '@angular/core';
import { ResetPasswordUseCase } from '../use-cases/reset-password.usecase';

@Injectable({ providedIn: 'root' })
export class PasswordResetConfirmFacade {
  private readonly reset = inject(ResetPasswordUseCase);

  resetPassword(token: string, newPassword: string, confirmPassword: string): Promise<void> {
    return this.reset.execute(token, newPassword, confirmPassword);
  }
}
