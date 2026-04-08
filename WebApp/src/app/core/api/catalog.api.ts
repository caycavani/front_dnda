import { inject, Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { environment } from 'environments/environment';
import { firstValueFrom } from 'rxjs';
import { CountryRefDto } from 'app/features/security/user/infrastructure/references/country-ref.dto';
import { RoleRefDto } from 'app/features/security/user/infrastructure/references/role-ref.dto';
import { DependencyRefDto } from 'app/features/security/user/infrastructure/references/dependency-ref.dto';

@Injectable({ providedIn: 'root' })
export class CatalogApi {
  private readonly http = inject(HttpClientService);
  private readonly urlCorrespondence = `${environment.api.correspondenceManager}`;

  getCountries() {
    return firstValueFrom(this.http.get<CountryRefDto[]>(`${this.urlCorrespondence}/Countries`));
  }

  getDependencies() {
    return firstValueFrom(
      this.http.get<DependencyRefDto[]>(`${this.urlCorrespondence}/Dependencies`),
    );
  }

  getRoles() {
    return firstValueFrom(this.http.get<RoleRefDto[]>(`${this.urlCorrespondence}/Roles`));
  }
}
