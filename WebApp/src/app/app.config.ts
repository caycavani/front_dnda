import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { DEFAULT_APP_CONFIG } from './core/config/app-config.default';
import { APP_CONFIG } from './core/config/app-config.token';
import { provideI18n } from './core/i18n/transloco.config';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { browserStorage } from './core/tokens/browser.storage';
import { STORAGE } from './core/tokens/storage.token';
import { AuthRepository } from './features/identity/login/domain/repositories/auth.repository';
import { AuthHttpRepository } from './features/identity/login/infrastructure/repositories/auth-http.repository';
// Repositories - Correspondence
import { CustomerRepository } from './features/correspondence/customer/domain/repositories/customer.repository';
import { CustomerHttpRepository } from './features/correspondence/customer/infrastructure/repositories/customer-http.repository';
import { DependencyRepository } from './features/correspondence/dependency/domain/repositories/dependency.repository';
import { DependencyHttpRepository } from './features/correspondence/dependency/infrastructure/repositories/dependency-http.repository';
import { ProcessTypeRepository } from './features/correspondence/process-type/domain/repositories/process-type.repository';
import { ProcessTypeHttpRepository } from './features/correspondence/process-type/infrastructure/repositories/process-type-http.repository';
// Repositories - Geography
import { CountryRepository } from './features/geography/country/domain/repositories/country.repository';
import { CountryHttpRepository } from './features/geography/country/infrastructure/repositories/country-http.repository';
// Repositories - Identity
import { PasswordResetConfirmRepository } from './features/identity/password-reset-confirm/domain/repositories/password-reset-confirm.repository';
import { PasswordResetConfirmHttpRepository } from './features/identity/password-reset-confirm/infrastructure/repositories/password-reset-confirm-http.repository';
import { PasswordResetRepository } from './features/identity/password-reset-request/domain/repositories/password-reset.repository';
import { PasswordResetHttpRepository } from './features/identity/password-reset-request/infrastructure/repositories/password-reset-http.repository';
// Repositories - Security
import { DashboardRepository } from './features/correspondence/dashboard/domain/repositories/dashboard.repository';
import { DashboardHttpRepository } from './features/correspondence/dashboard/infrastructure/repositories/dashboard-http.repository';
import { DepartamentRepository } from './features/geography/departament/domain/repositories/departament-repository';
import { DepartamentHttpRepository } from './features/geography/departament/infrastructure/repositories/departament-http.repository';
import { MunicipalityRepository } from './features/geography/municipality/domain/repositories/municipality-repository';
import { MunicipalityHttpRepository } from './features/geography/municipality/infrastructure/repositories/municipality-http.repository';
import { PermissionRepository } from './features/security/domain/repositories/permission-repository';
import { RoleRepository } from './features/security/domain/repositories/role.repository';
import { ModuleRepository } from './features/security/module/domain/repositories/module-repository';
import { ModuleHttpRepository } from './features/security/module/infrastructure/repositories/module-http.repository';
import { PermissionHttpRepository } from './features/security/permission/infrastructure/repositories/permission-http.repository';
import { RoleHttpRepository } from './features/security/role/infrastructure/repositories/role-http.repository';
import { UserCatalogRepository } from './features/security/user/domain/repositories/user-catalog.repository';
import { UserRepository } from './features/security/user/domain/repositories/user-repository';
import { UserCatalogHttpRepository } from './features/security/user/infrastructure/repositories/user-catalog-http.repository';
import { UserHttpRepository } from './features/security/user/infrastructure/repositories/user-http.repository';
import { TranslocoService } from '@ngneat/transloco';
import { firstValueFrom } from 'rxjs';

export const appConfig: ApplicationConfig = {
  providers: [
    // Bindings repositorios
    { provide: PermissionRepository, useClass: PermissionHttpRepository },
    { provide: DepartamentRepository, useClass: DepartamentHttpRepository },
    { provide: MunicipalityRepository, useClass: MunicipalityHttpRepository },
    { provide: ModuleRepository, useClass: ModuleHttpRepository },
    { provide: UserRepository, useClass: UserHttpRepository },
    { provide: CustomerRepository, useClass: CustomerHttpRepository },
    { provide: DashboardRepository, useClass: DashboardHttpRepository },
    { provide: DependencyRepository, useClass: DependencyHttpRepository },
    { provide: ProcessTypeRepository, useClass: ProcessTypeHttpRepository },
    { provide: CountryRepository, useClass: CountryHttpRepository },
    { provide: AuthRepository, useClass: AuthHttpRepository },
    { provide: PasswordResetConfirmRepository, useClass: PasswordResetConfirmHttpRepository },
    { provide: PasswordResetRepository, useClass: PasswordResetHttpRepository },
    { provide: RoleRepository, useClass: RoleHttpRepository },
    { provide: UserCatalogRepository, useClass: UserCatalogHttpRepository },
    provideI18n(),
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor, errorInterceptor])),
    provideZonelessChangeDetection(),
    { provide: APP_CONFIG, useValue: DEFAULT_APP_CONFIG },
    { provide: STORAGE, useValue: browserStorage },
    provideAppInitializer(() => {
      const transloco = inject(TranslocoService);
      return firstValueFrom(transloco.load('es-CO'));
    }),
  ],
};
