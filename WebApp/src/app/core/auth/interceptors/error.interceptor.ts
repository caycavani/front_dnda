import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 0) {
        alert('No se puede conectar al servidor');
      }

      if (error.status === 401 && !req.url.includes('/login')) {
        authService.logout();
        router.navigate(['/login']);
      }

      if (error.status === 403) {
        router.navigate(['/not-found']);
      }

      if (error.status >= 500) {
        alert('Error interno del servidor');
      }

      return throwError(() => error);
    })
  );
};
