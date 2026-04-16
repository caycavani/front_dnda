import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { HttpClientService } from 'app/core/api/http-client.service';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { CountryRef } from '../../domain/references/country-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { PositionRef } from '../../domain/references/position-ref';
import { RoleRef } from '../../domain/references/role-ref';
import { UserCatalogRepository } from '../../domain/repositories/user-catalog.repository';
import { CountryRefDto } from '../references/country-ref.dto';
import { DependencyRefDto } from '../references/dependency-ref.dto';
import { PositionRefDto } from '../references/position-ref.dto';
import { RoleRefDto } from '../references/role-ref.dto';
import { CountryRefMapper } from '../mappers/country-ref.mapper';
import { DependencyRefMapper } from '../mappers/dependency-ref.mapper';
import { PositionRefMapper } from '../mappers/position-ref.mapper';
import { RoleRefMapper } from '../mappers/role-ref.mapper';

@Injectable()
export class UserCatalogHttpRepository implements UserCatalogRepository {
  private readonly http        = inject(HttpClientService);
  private readonly catalogUrl  = `${environment.api.correspondenceManager}/api/v1`;
  private readonly authUrl     = `${environment.api.auth}/auth/api/v1`;

  async getCountries(): Promise<CountryRef[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CountryRefDto>>>(`${this.catalogUrl}/Countries`),
    );
    return PageMapper.fromApiResult(response, CountryRefMapper.toDomain).items;
  }

  async getDependencies(): Promise<DependencyRef[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<DependencyRefDto>>>(`${this.catalogUrl}/dependencies`),
    );
    return PageMapper.fromApiResult(response, DependencyRefMapper.toDomain).items;
  }

  async getPositions(): Promise<PositionRef[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<PositionRefDto>>>(`${this.authUrl}/positions`),
    );
    return PageMapper.fromApiResult(response, PositionRefMapper.toDomain).items;
  }

  async getRoles(): Promise<RoleRef[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<RoleRefDto>>>(`${this.authUrl}/roles`),
    );
    return PageMapper.fromApiResult(response, RoleRefMapper.toDomain).items;
  }
}
