import { AppConfig } from './app-config.token';
import { environment } from '../../../environments/environment';

export const DEFAULT_APP_CONFIG: AppConfig = {
  api: {
    auth: environment.api.auth,
    correspondenceManager: environment.api.correspondenceManager,
  },
};
