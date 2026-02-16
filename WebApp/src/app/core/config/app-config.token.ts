import { InjectionToken } from '@angular/core';

export interface AppConfig {
  api: {
    auth: string;
    correspondenceManager: string;
  };
}

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');
