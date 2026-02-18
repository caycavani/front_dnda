import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from 'environments/environment';

import { PasswordResetConfirmRepository } from '../../domain/repositories/password-reset-confirm.repository';

@Injectable()
export class PasswordResetConfirmHttpRepository implements PasswordResetConfirmRepository {
  private http = inject(HttpClient);
  private baseUrl = `${environment.api.auth}/auth`;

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
