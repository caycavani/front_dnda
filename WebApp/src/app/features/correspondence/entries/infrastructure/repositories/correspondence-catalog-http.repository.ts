import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';

import { CustomerRef } from '../../domain/references/customer-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';

import { CustomerRefDto } from '../dto/customer-ref.dto';
import { DependencyRefDto } from '../dto/dependency-ref.dto';
import { ProcesTypeRefDto } from '../dto/proces-type-ref.dto';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { ProcesTypeRef } from '../../domain/references/procesType-ref';
import { ReceptionMediumRef } from '../../domain/references/reception-medium.ref';
import { RepresentativeQualityRef } from '../../domain/references/representative-quality.ref';
import { RequesterTypeRef } from '../../domain/references/requester-type.ref';
import { ReceptionMediumRefDto } from '../dto/reception-medium-ref.dto';
import { RepresentativeQualityRefDto } from '../dto/representative-quality-ref.dto';
import { RequesterTypeRefDto } from '../dto/requester-type-ref.dto';
import { CustomerRefMapper } from '../mappers/customer-ref.mapper';
import { DependencyRefMapper } from '../mappers/dependency-ref.mapper';
import { ProcesTypeRefMapper } from '../mappers/proces-type-ref.mapper';
import { ReceptionMediumRefMapper } from '../mappers/reception-medium-ref.mapper';
import { RepresentativeQualityRefMapper } from '../mappers/representative-quality-ref.mapper';
import { RequesterTypeRefMapper } from '../mappers/requester-type-ref.mapper';
import { DocumentTypeRef } from '../../domain/references/document-types';
import { DocumentTypeRefMapper } from '../mappers/document-type-ref.mapper';
import { DocumentTypeRefDto } from '../dto/document-type-ref.dto';
import { CountryRef } from '../../domain/references/country-ref';
import { CountryRefMapper } from '../mappers/country-ref.mapper';
import { CountryRefDto } from '../dto/country-ref.dto';

@Injectable()
export class CorrespondenceCatalogHttpRepository implements CorrespondenceCatalogRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}`;

  async getCountries(): Promise<Page<CountryRef>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CountryRefDto>>>(`${this.baseUrl}/Countries`),
    );

    return PageMapper.fromApiResult(response, CountryRefMapper.toDomain);
  }

  async getCustomers(): Promise<Page<CustomerRef>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CustomerRefDto>>>(`${this.baseUrl}/Customers`),
    );

    return PageMapper.fromApiResult(response, CustomerRefMapper.toDomain);
  }

  async getDocumentTypes(): Promise<Page<DocumentTypeRef>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<DocumentTypeRefDto>>>(
        `${this.baseUrl}/document-types`,
      ),
    );
    return PageMapper.fromApiResult(response, DocumentTypeRefMapper.toDomain);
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
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<RequesterTypeRefDto>>>(
        `${this.baseUrl}/personType`,
      ),
    );
    return PageMapper.fromApiResult(response, RequesterTypeRefMapper.toDomain);
  }
  async getRepresentativeQualities(): Promise<Page<RepresentativeQualityRef>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<RepresentativeQualityRefDto>>>(
        `${this.baseUrl}/quality-of-representatives`,
      ),
    );
    return PageMapper.fromApiResult(response, RepresentativeQualityRefMapper.toDomain);
  }
  async getReceptionMedia(): Promise<Page<ReceptionMediumRef>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<ReceptionMediumRefDto>>>(
        `${this.baseUrl}/correspondence-medium`,
      ),
    );
    return PageMapper.fromApiResult(response, ReceptionMediumRefMapper.toDomain);
  }
}
