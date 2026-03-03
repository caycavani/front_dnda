import { Injectable, inject, signal } from '@angular/core';
import { PasswordResetRequestFacade } from '../facades/password-reset-request.facade';
import { NotificationService } from 'app/core/ui/notifications/notification.service';

@Injectable({ providedIn: 'root' })
export class PasswordResetRequestViewModel {
  private readonly facade = inject(PasswordResetRequestFacade);
  private readonly notifications = inject(NotificationService);

  loading = signal(false);
  success = signal(false);
  error = signal<string | null>(null);

  async request(email: string) {
    this.loading.set(true);
    this.error.set(null);
    this.success.set(false);

    try {
      await this.facade.request(email);
      this.success.set(true);
      this.notifications.show({
        type: 'success',
        message: 'auth.send.success',
      });
    } catch {
      this.error.set('auth.reset.email_not_found');
    }

    this.loading.set(false);
  }
}
