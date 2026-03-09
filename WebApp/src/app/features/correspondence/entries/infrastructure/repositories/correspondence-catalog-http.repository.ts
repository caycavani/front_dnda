import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';

import { CustomerRef } from '../../domain/references/customer-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';

import { CustomerRefDto } from '../dto/customer-ref.dto';
import { DependencyRefDto } from '../dto/dependency-ref.dto';
import { ProcesTypeRefDto } from '../dto/proces-type-ref.dto';

import { environment } from 'environments/environment';
import { ProcesTypeRef } from '../../domain/references/procesType-ref';
import { CustomerRefMapper } from '../mappers/customer-ref.mapper';
import { DependencyRefMapper } from '../mappers/dependency-ref.mapper';
import { ProcesTypeRefMapper } from '../mappers/proces-type-ref.mapper';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';

@Injectable()
export class CorrespondenceCatalogHttpRepository implements CorrespondenceCatalogRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.api.correspondenceManager}`;

  async getCustomers(): Promise<CustomerRef[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<CustomerRefDto[]>>(`${this.baseUrl}/Customers`),
    );

    return response.Data.map(CustomerRefMapper.toDomain);
  }

  async getDependencies(): Promise<DependencyRef[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<DependencyRefDto>>>(
        `${this.baseUrl}/dependencies`,
      ),
    );

    return response.Data.Content.map(DependencyRefMapper.toDomain);
  }

  async getProcessTypes(): Promise<ProcesTypeRef[]> {
    const response = await firstValueFrom(
      this.http.get<PaginatedApiResult<ProcesTypeRefDto>>(
        `${this.baseUrl}/process-types`,
      ),
    );
    
    return response.Content.map(ProcesTypeRefMapper.toDomain);
  }
}
