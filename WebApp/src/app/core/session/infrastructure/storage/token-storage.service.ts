import { inject, Injectable } from '@angular/core';
import { STORAGE } from 'app/core/tokens/storage.token';

@Injectable({ providedIn: 'root' })
export class TokenStorage {
  private readonly storage = inject(STORAGE);
  private readonly TOKEN_KEY = 'auth_token';
  private readonly PERMISSIONS_KEY = 'auth_permissions';

  setToken(token: string): void {
    this.storage.set(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return this.storage.get(this.TOKEN_KEY);
  }

  setPermissionCodes(codes: string[]): void {
    this.storage.set(this.PERMISSIONS_KEY, JSON.stringify(codes));
  }

  getPermissionCodes(): string[] {
    const raw = this.storage.get(this.PERMISSIONS_KEY);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as string[];
    } catch {
      return [];
    }
  }

  clear(): void {
    this.storage.remove(this.TOKEN_KEY);
    this.storage.remove(this.PERMISSIONS_KEY);
  }
}
