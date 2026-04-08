import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { LoggerService } from '../logger/logger.service';
import { SessionService } from '../session/application/session.service';
import { TokenStorage } from '../session/infrastructure/storage/token-storage.service';
import { MatDialog } from '@angular/material/dialog';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const session = inject(SessionService);
  const logger = inject(LoggerService);
  const tokenStorage = inject(TokenStorage);
  const dialog = inject(MatDialog); // ← agrega esto

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      logger.error('HTTP error', {
        status: error.status,
        url: req.url,
        message: error.message,
      });

      if (error.status === 401 && !req.url.includes('/login')) {
        dialog.closeAll(); 
        session.clear();
        tokenStorage.clear();
        router.navigate(['/login'], {
          queryParams: { reason: 'session-expired' }
        });
      }

      if (error.status === 403) {
        router.navigate(['/unauthorized']);
      }

      return throwError(() => error);
    }),
  );
};