import { Injectable, inject, signal } from '@angular/core';
import { PasswordResetRequestFacade } from '../facades/password-reset-request.facade';

@Injectable()
export class PasswordResetRequestViewModel {
  private facade = inject(PasswordResetRequestFacade);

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
    } catch {
      this.error.set('auth.reset.email_not_found');
    }

    this.loading.set(false);
  }
}
