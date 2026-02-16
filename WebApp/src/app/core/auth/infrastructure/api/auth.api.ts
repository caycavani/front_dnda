import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { HttpClientService } from 'app/core/api/http-client.service';
import { APP_CONFIG, AppConfig } from 'app/core/config/app-config.token';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private http = inject(HttpClientService);
  private config = inject<AppConfig>(APP_CONFIG);

  private baseUrl = this.config.api.auth;

  login(username: string, password: string) {
    return this.http.post<string>(`${this.baseUrl}/auth/login`, { username, password });
  }
}
