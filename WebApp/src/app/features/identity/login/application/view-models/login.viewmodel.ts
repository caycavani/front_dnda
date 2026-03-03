import { Injectable, inject, signal } from '@angular/core';
import { LoginFacade } from '../facades/login.facade';
import { AUTH_VALIDATION_KEYS } from '../../presentation/validation/auth-validation.keys';

@Injectable({ providedIn: 'root' })
export class LoginViewModel {
  private readonly facade = inject(LoginFacade);

  validationKeys = AUTH_VALIDATION_KEYS;

  loading = signal(false);
  error = signal<string | null>(null);

  async login(username: string, password: string) {
    this.loading.set(true);
    this.error.set(null);

    try {
      await this.facade.loginUser(username, password);
    } catch {
      this.error.set('auth.login.invalid_credentials');
    }

    this.loading.set(false);
  }
}
