import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { APP_CONFIG } from './core/config/app-config.token';
import { DEFAULT_APP_CONFIG } from './core/config/app-config.default';
import { STORAGE } from './core/tokens/storage.token';
import { browserStorage } from './core/tokens/browser.storage';
import { provideI18n } from './core/i18n/transloco.config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideI18n(),
    provideAnimations(),
    provideToastr({ timeOut: 4000, preventDuplicates: false, positionClass: 'toast-top-right' }),
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor, errorInterceptor])),
    provideZonelessChangeDetection(),
    { provide: APP_CONFIG, useValue: DEFAULT_APP_CONFIG },
    { provide: STORAGE, useValue: browserStorage },
  ],
};
