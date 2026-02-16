import { inject, Injectable } from '@angular/core';
import { JwtPayload } from './jwt-payload.model';
import { STORAGE } from 'app/core/tokens/storage.token';

@Injectable({ providedIn: 'root' })
export class TokenStorage {
  private storage = inject(STORAGE);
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

  decodePayload(token: string): JwtPayload {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
        .join(''),
    );

    return JSON.parse(jsonPayload);
  }

  isExpired(token: string): boolean {
    try {
      const payload = this.decodePayload(token);
      return Date.now() >= payload.exp * 1000;
    } catch {
      return true;
    }
  }
}
