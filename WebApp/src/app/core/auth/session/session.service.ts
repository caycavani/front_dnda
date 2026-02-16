import { computed, inject, Injectable, signal } from '@angular/core';
import { TokenStorage } from '../infrastructure/security/token.storage';
import { mapJwtToSession } from '../infrastructure/security/jwt.mapper';
import { Session } from '../domain/models/session.model';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private tokenStorage = inject(TokenStorage);

  private _session = signal<Session | null>(null);

  session = computed(() => this._session());
  user = computed(() => this._session()?.user ?? null);
  isAuthenticated = computed(() => !!this._session());

  restore(token: string) {
    const payload = this.tokenStorage.decodePayload(token);
    const session = mapJwtToSession(token, payload);
    this._session.set(session);
  }

  clear() {
    this._session.set(null);
    this.tokenStorage.clearToken();
  }
}
