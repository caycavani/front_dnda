import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from 'environments/environment';

import { PasswordResetRepository } from '../../domain/repositories/password-reset.repository';

@Injectable({ providedIn: 'root' })
export class PasswordResetHttpRepository implements PasswordResetRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.api.auth}/auth/api/v1`;

  async request(email: string): Promise<void> {
    await firstValueFrom(this.http.post(`${this.baseUrl}/request-password-reset`, { email }));
  }
}
