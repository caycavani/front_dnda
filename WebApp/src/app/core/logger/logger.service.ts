import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  log(message: unknown, ...optional: unknown[]) {
    console.log('[APP]', message, ...optional);
  }

  warn(message: unknown, ...optional: unknown[]) {
    console.warn('[APP]', message, ...optional);
  }

  error(message: unknown, ...optional: unknown[]) {
    console.error('[APP]', message, ...optional);
  }

  debug(message: unknown, ...optional: unknown[]) {
    if (!this.isProduction()) {
      console.debug('[APP]', message, ...optional);
    }
  }

  private isProduction(): boolean {
    return false;
  }
}
