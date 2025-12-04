import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Authority, JwtPayload, LoginResponse, User } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private mainUrl = `${environment.apiBaseUrl}`;
  private loginUrl = this.mainUrl + `/auth/login`;

  // RAM: Estado en memoria (reactivo)
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  // Disco: Para persistencia entre recargas
  private readonly TOKEN_KEY = 'auth_token';

  public userPermissions = signal<string[]>([]);

  constructor() {
    this.restoreSessionFromStorage();
  }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(
        this.loginUrl,
        { username, password },
        { responseType: 'text' as 'json' }
      )
      .pipe(
        tap((token: string) => {
          this.handleLoginSuccess(token);
        })
      );
  }

  private handleLoginSuccess(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);

    const payload = this.decodeJwtToken(token);

    const user: User = {
      id: payload.UserId,
      username: payload.unique_name,
      authorities: payload.authorities.map((a: Authority) => a.authority),
    };

    this.currentUserSubject.next(user);
    this.userPermissions.set(user.authorities);
  }

  private decodeJwtToken(token: string): JwtPayload {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      return JSON.parse(jsonPayload) as JwtPayload;
    } catch (error) {
      console.error('Error decodificando token JWT:', error);
      throw new Error('Token JWT inválido');
    }
  }

  private restoreSessionFromStorage(): void {
    const token = localStorage.getItem(this.TOKEN_KEY);

    if (token) {
      try {
        const payload = this.decodeJwtToken(token);
        const now = Math.floor(Date.now() / 1000); // Tiempo actual en segundos

        if (payload.exp > now) {
          const user: User = {
            id: payload.UserId,
            username: payload.unique_name,
            authorities: payload.authorities.map((a: Authority) => a.authority),
          };

          this.currentUserSubject.next(user);
          this.userPermissions.set(user.authorities);
        } else {
          this.clearStorage();
        }
      } catch {
        this.clearStorage();
      }
    }
  }

  logout(): void {
    this.currentUserSubject.next(null);
    this.userPermissions.set([]);

    this.clearStorage();

    this.router.navigate(['/DNDA/login']);
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = this.decodeJwtToken(token);
      return Date.now() >= payload.exp * 1000;
    } catch {
      return true;
    }
  }

  private clearStorage(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  hasAuthority(authority: string): boolean {
    return this.userPermissions().includes(authority);
  }

  hasAnyAuthority(authorities: string[]): boolean {
    return authorities.some((a) => this.userPermissions().includes(a));
  }
}
