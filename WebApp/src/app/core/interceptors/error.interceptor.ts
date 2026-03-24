import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { LoggerService } from '../logger/logger.service';
import { SessionService } from '../session/application/session.service';
import { TokenStorage } from '../session/infrastructure/storage/token-storage.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const session = inject(SessionService);
  const logger = inject(LoggerService);
  const tokenStorage = inject(TokenStorage);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      logger.error('HTTP error', {
        status: error.status,
        url: req.url,
        message: error.message,
      });

      if (error.status === 401 && !req.url.includes('/login')) {
        const token = tokenStorage.getToken();
        if (!token) {
          session.clear();
          router.navigate(['/login']);
        } else {
          router.navigate(['/not-found']);
        }
      }

      if (error.status === 403) {
        router.navigate(['/unauthorized']);
      }

      return throwError(() => error);
    }),
  );
};
