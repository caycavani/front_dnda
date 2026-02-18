import { Injectable, inject, signal } from '@angular/core';
import { LoginFacade } from '../facades/login.facade';

@Injectable()
export class LoginViewModel {
  private facade = inject(LoginFacade);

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
