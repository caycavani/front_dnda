import { Injectable, inject, signal } from '@angular/core';
import { LoginFacade } from '../facades/login.facade';
import { AUTH_VALIDATION_KEYS } from '../../presentation/validation/auth-validation.keys';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';

@Injectable({ providedIn: 'root' })
export class LoginViewModel {
  private readonly facade = inject(LoginFacade);
  private readonly notificationService = inject(NotificationService);

  validationKeys = AUTH_VALIDATION_KEYS;

  loading = signal(false);
  error = signal<string | null>(null);

  async login(username: string, password: string) {
    this.loading.set(true);
    this.error.set(null);

    try {
      await this.facade.loginUser(username, password);
    } catch (error: any) {
      const message = extractHttpError(error);
      this.error.set(message);
      console.log(error);
      this.notificationService.show({
        type: 'error',
        message: 'auth.login.invalid_credentials',
        detail: extractHttpError(error),
      });
    }

    this.loading.set(false);
  }
}
