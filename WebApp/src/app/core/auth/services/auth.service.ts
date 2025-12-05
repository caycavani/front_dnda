import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../../environments/environment';

import { JwtPayload, User, LoginResponse, Authority } from '../models/user.model';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private tokenService = inject(TokenService);

  private mainUrl = `${environment.apiBaseUrl}`;
  private loginUrl = this.mainUrl + `/auth/login`;

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  public userPermissions = signal<string[]>([]);

  constructor() {
    this.restoreSession();
  }

  // LOGIN ---------------------------------
  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(
        this.loginUrl,
        { username, password },
        { responseType: 'text' as 'json' }
      )
      .pipe(tap((token: string) => this.handleLoginSuccess(token)));
  }

  private handleLoginSuccess(token: string): void {
    this.tokenService.setToken(token);

    const payload = this.tokenService.decodePayload(token);
    const user = this.mapPayloadToUser(payload);

    this.currentUserSubject.next(user);
    this.userPermissions.set(user.authorities);
  }

  // MAPEO DE JWT A USER --------------------
  private mapPayloadToUser(payload: JwtPayload): User {
    return {
      id: payload.UserId,
      username: payload.unique_name,
      authorities: payload.authorities.map((a: Authority) => a.authority),
    };
  }

  // RESTAURAR SESIÓN ----------------------
  private restoreSession(): void {
    const token = this.tokenService.getToken();
    if (!token) return;

    if (this.tokenService.isExpired(token)) {
      this.logout();
      return;
    }

    const payload = this.tokenService.decodePayload(token);
    const user = this.mapPayloadToUser(payload);

    this.currentUserSubject.next(user);
    this.userPermissions.set(user.authorities);
  }

  // LOGOUT --------------------------------
  logout(): void {
    this.tokenService.clearToken();
    this.currentUserSubject.next(null);
    this.userPermissions.set([]);
    this.router.navigate(['/login']);
  }

  // GUARD LOGIC ---------------------------
  isAuthenticated(): boolean {
    const token = this.tokenService.getToken();
    if (!token) return false;

    if (this.tokenService.isExpired(token)) {
      this.logout();
      return false;
    }

    return this.currentUserSubject.value !== null;
  }

  // PERMISOS ------------------------------
  hasAuthority(authority: string): boolean {
    return this.userPermissions().includes(authority);
  }

  hasAnyAuthority(authorities: string[]): boolean {
    return authorities.some((a) => this.userPermissions().includes(a));
  }
}
