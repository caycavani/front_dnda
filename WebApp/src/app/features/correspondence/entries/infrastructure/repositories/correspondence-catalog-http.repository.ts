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
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { Page } from 'app/shared/domain/page';
import { ReceptionMediumRef } from '../../domain/references/reception-medium.ref';
import { RepresentativeQualityRef } from '../../domain/references/representative-quality.ref';
import { RequesterTypeRef } from '../../domain/references/requester-type.ref';

@Injectable()
export class CorrespondenceCatalogHttpRepository implements CorrespondenceCatalogRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.api.correspondenceManager}`;

  async getCustomers(): Promise<Page<CustomerRef>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CustomerRefDto>>>(`${this.baseUrl}/Customers`),
    );

    return PageMapper.fromApiResult(response, CustomerRefMapper.toDomain);
  }

  async getDependencies(): Promise<Page<DependencyRef>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<DependencyRefDto>>>(
        `${this.baseUrl}/dependencies`,
      ),
    );
    return PageMapper.fromApiResult(response, DependencyRefMapper.toDomain);
  }

  async getProcessTypes(): Promise<Page<ProcesTypeRef>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<ProcesTypeRefDto>>>(
        `${this.baseUrl}/process-types`,
      ),
    );
    return PageMapper.fromApiResult(response, ProcesTypeRefMapper.toDomain);
  }

  async getRequesterTypes(): Promise<Page<RequesterTypeRef>> {
    throw new Error('Method not implemented.');
  }
  async getRepresentativeQualities(): Promise<Page<RepresentativeQualityRef>> {
    throw new Error('Method not implemented.');
  }
  async getReceptionMedia(): Promise<Page<ReceptionMediumRef>> {
    throw new Error('Method not implemented.');
  }
}
