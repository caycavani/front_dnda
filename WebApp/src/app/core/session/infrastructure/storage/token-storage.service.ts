import { inject, Injectable } from '@angular/core';
import { STORAGE } from 'app/core/tokens/storage.token';

@Injectable({ providedIn: 'root' })
export class TokenStorage {
  private readonly storage = inject(STORAGE);
  private readonly TOKEN_KEY = 'auth_token';

  setToken(token: string): void {
    this.storage.set(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return this.storage.get(this.TOKEN_KEY);
  }

  clearToken(): void {
    this.storage.remove(this.TOKEN_KEY);
  }
}
