import { inject, Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { PermissionService } from './permission.service';
import { NavigationService } from 'app/shell/navigation/navigation.service';
import { mapTokenToSession } from '../infrastructure/security/session-token.mapper';
import { TokenStorage } from '../infrastructure/storage/token-storage.service';
import { Router } from '@angular/router';
import { AuthRepository } from 'app/features/identity/login/domain/repositories/auth.repository';

@Injectable({ providedIn: 'root' })
export class SessionFacade {
  private readonly session = inject(SessionService);
  private readonly permissionService = inject(PermissionService);
  private readonly navigation = inject(NavigationService);
  private readonly tokenStorage = inject(TokenStorage);
  private readonly authRepo = inject(AuthRepository);
  private readonly router = inject(Router);

  user = this.session.user;
  isAuthenticated = this.session.isAuthenticated;

  hasPermission(code: string): boolean {
    return this.permissionService.has(code);
  }

  startSession(token: string, codes: string[]): void {
    const { user } = mapTokenToSession(token);
    this.session.start(user, codes);
    this.navigation.rebuild();
  }

  endSession(): void {
    this.tokenStorage.clear();
    this.session.clear();
    this.navigation.rebuild();
    this.router.navigateByUrl('/login');
  }

  async restoreFromStorage(): Promise<void> {
    const token = this.tokenStorage.getToken();
    if (!token) return;

    const codes = await this.authRepo.getMyPermissions();
    const { user } = mapTokenToSession(token);

    this.session.start(user, codes);
    this.navigation.rebuild();
  }
}
