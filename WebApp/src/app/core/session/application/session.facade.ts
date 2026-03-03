import { inject, Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { NavigationService } from 'app/shell/navigation/navigation.service';
import { mapTokenToSession } from '../infrastructure/security/session-token.mapper';
import { TokenStorage } from '../infrastructure/storage/token-storage.service';

@Injectable({ providedIn: 'root' })
export class SessionFacade {
  private readonly session = inject(SessionService);
  private readonly navigation = inject(NavigationService);
  private readonly tokenStorage = inject(TokenStorage);

  user = this.session.user;
  isAuthenticated = this.session.isAuthenticated;

  startSession(token: string): void {
    const sessionData = mapTokenToSession(token);

    this.session.start(sessionData.user, sessionData.permissions);

    this.navigation.rebuild();
  }

  endSession(): void {
    this.session.clear();
    this.navigation.rebuild();
  }

  restoreFromStorage(): void {
    const token = this.tokenStorage.getToken();

    if (!token) return;

    const sessionData = mapTokenToSession(token);

    this.session.start(sessionData.user, sessionData.permissions);

    this.navigation.rebuild();
  }
}
