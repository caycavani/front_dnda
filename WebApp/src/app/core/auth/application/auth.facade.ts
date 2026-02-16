import { inject, Injectable } from '@angular/core';
import { AuthApi } from '../infrastructure/api/auth.api';
import { SessionService } from '../session/session.service';
import { TokenStorage } from '../infrastructure/security/token.storage';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private api = inject(AuthApi);
  private session = inject(SessionService);
  private tokenStorage = inject(TokenStorage);

  login(username: string, password: string) {
    return this.api.login(username, password).pipe(
      tap((token) => {
        this.tokenStorage.setToken(token);
        this.session.restore(token);
      }),
    );
  }

  logout() {
    this.session.clear();
  }

  user = this.session.user;
  isAuthenticated = this.session.isAuthenticated;
}
