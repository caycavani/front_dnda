import { inject, Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { NavigationService } from 'app/shell/navigation/navigation.service';
import { mapTokenToSession } from '../infrastructure/security/session-token.mapper';
import { TokenStorage } from '../infrastructure/storage/token-storage.service';
import { mapAuthoritiesToPermissions } from '../infrastructure/security/jwt-permission.mapper';

@Injectable({ providedIn: 'root' })
export class SessionFacade {
  private readonly session = inject(SessionService);
  private readonly navigation = inject(NavigationService);
  private readonly tokenStorage = inject(TokenStorage);

  user = this.session.user;
  isAuthenticated = this.session.isAuthenticated;

  startSession(token: string, codes: string[]): void {
    const { user } = mapTokenToSession(token);
    const permissions = mapAuthoritiesToPermissions(codes);

    this.session.start(user, permissions);
    this.navigation.rebuild();
  }

  endSession(): void {
    this.tokenStorage.clear();
    this.session.clear();
    this.navigation.rebuild();
  }

  restoreFromStorage(): void {
    const token = this.tokenStorage.getToken();
    const codes = this.tokenStorage.getPermissionCodes();

    if (!token) return;

    const { user } = mapTokenToSession(token);
    const permissions = mapAuthoritiesToPermissions(codes);

    this.session.start(user, permissions);
    this.navigation.rebuild();
  }
}
