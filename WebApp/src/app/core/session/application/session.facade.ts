import { inject, Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { NavigationService } from 'app/shell/navigation/navigation.service';
import { mapTokenToSession } from '../infrastructure/security/session-token.mapper';

@Injectable({ providedIn: 'root' })
export class SessionFacade {
  private session = inject(SessionService);
  private navigation = inject(NavigationService);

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
}
