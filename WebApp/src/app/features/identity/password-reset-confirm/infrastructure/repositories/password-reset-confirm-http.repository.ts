import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from 'environments/environment';

import { PasswordResetConfirmRepository } from '../../domain/repositories/password-reset-confirm.repository';

@Injectable({ providedIn: 'root' })
export class PasswordResetConfirmHttpRepository implements PasswordResetConfirmRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.api.auth}/auth/api/v1/`;

  async reset(token: string, newPassword: string, confirmPassword: string): Promise<void> {
    await firstValueFrom(
      this.http.post(`${this.baseUrl}/reset-password`, {
        token,
        newPassword,
        confirmPassword,
      }),
    );
  }
}
