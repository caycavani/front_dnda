import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PasswordResetService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.apiBaseUrl}`;
  private passwordUrl = this.mainUrl + `/auth`;

  requestReset(email: string) {
    return this.http.post(`${this.passwordUrl}/request-password-reset`, { email });
  }

  resetPassword(token: string, newPassword: string, confirmPassword: string) {
    return this.http.post(`${this.passwordUrl}/reset-password`, {
      token,
      newPassword,
      confirmPassword,
    });
  }

  requestResetSimulado(email: string): Observable<any> {
    console.log('Simulando petición de reset con 2 segundos de espera...');

    // Emite un valor vacío después de 2000ms
    return of(null).pipe(delay(2000));
  }
}
