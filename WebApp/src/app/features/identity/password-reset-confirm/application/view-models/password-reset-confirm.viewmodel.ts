import { Injectable, inject, signal } from '@angular/core';
import { PasswordResetConfirmFacade } from '../facades/password-reset-confirm.facade';
import { NotificationService } from 'app/core/ui/notifications/notification.service';

@Injectable({ providedIn: 'root' })
export class PasswordResetConfirmViewModel {
  private readonly facade = inject(PasswordResetConfirmFacade);
  private readonly notifications = inject(NotificationService);

  loading = signal(false);
  success = signal(false);
  error = signal<string | null>(null);

  async reset(token: string, newPassword: string, confirmPassword: string) {
    this.loading.set(true);
    this.error.set(null);
    this.success.set(false);

    if (newPassword !== confirmPassword) {
      this.error.set('auth.reset.passwords_do_not_match');
      this.loading.set(false);
      return;
    }

    try {
      await this.facade.resetPassword(token, newPassword, confirmPassword);
      this.success.set(true);
      this.notifications.show({
        type: 'success',
        message: 'auth.reset.success',
      });
    } catch {
      this.error.set('auth.reset.invalid_or_expired_token');
    }

    this.loading.set(false);
  }
}
