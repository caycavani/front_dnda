import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { AuthRepository } from '../../domain/repositories/auth.repository';
import { AuthMapper } from '../mappers/auth.mapper';
import { LoginResponseDto } from '../dto/login-response.dto';

import { HttpClientService } from 'app/core/api/http-client.service';
import { APP_CONFIG, AppConfig } from 'app/core/config';

@Injectable({ providedIn: 'root' })
export class AuthHttpRepository implements AuthRepository {
  private readonly http = inject(HttpClientService);
  private readonly config = inject<AppConfig>(APP_CONFIG);

  private readonly baseUrl = this.config.api.auth;

  async login(username: string, password: string): Promise<string> {
    const dto = await firstValueFrom(
      this.http.post<LoginResponseDto>(`${this.baseUrl}/auth/login`, { username, password }),
    );

    return AuthMapper.toDomain(dto);
  }
}
