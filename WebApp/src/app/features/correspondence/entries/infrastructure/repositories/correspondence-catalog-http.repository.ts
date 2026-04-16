import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';

import { CustomerRef } from '../../domain/references/customer-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';

import { CustomerRefDto } from '../dto/customer-ref.dto';
import { DependencyRefDto } from '../dto/dependency-ref.dto';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { CountryRef } from '../../domain/references/country-ref';
import { DocumentTypeRef } from '../../domain/references/document-types';
import { ReceptionMediumRef } from '../../domain/references/reception-medium.ref';
import { RepresentativeQualityRef } from '../../domain/references/representative-quality.ref';
import { RequesterTypeRef } from '../../domain/references/requester-type.ref';
import { CountryRefDto } from '../dto/country-ref.dto';
import { DocumentTypeRefDto } from '../dto/document-type-ref.dto';
import { ProcessTypeDependencyResponseDto } from '../dto/process-type-dependency-response.dto';
import { ReceptionMediumRefDto } from '../dto/reception-medium-ref.dto';
import { RepresentativeQualityRefDto } from '../dto/representative-quality-ref.dto';
import { RequesterTypeRefDto } from '../dto/requester-type-ref.dto';
import { CountryRefMapper } from '../mappers/country-ref.mapper';
import { CustomerRefMapper } from '../mappers/customer-ref.mapper';
import { DependencyRefMapper } from '../mappers/dependency-ref.mapper';
import { DocumentTypeRefMapper } from '../mappers/document-type-ref.mapper';
import { ProcessTypeDependencyResponseMapper } from '../mappers/process-type-dependency-response.mapper';
import { ReceptionMediumRefMapper } from '../mappers/reception-medium-ref.mapper';
import { RepresentativeQualityRefMapper } from '../mappers/representative-quality-ref.mapper';
import { RequesterTypeRefMapper } from '../mappers/requester-type-ref.mapper';
import { ProcessTypeRef } from '../../domain/references/procesType-ref';

@Injectable()
export class CorrespondenceCatalogHttpRepository implements CorrespondenceCatalogRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/api/v1`;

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

  async getProcessTypesList(idDependency: number): Promise<ProcessTypeRef[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<ProcessTypeDependencyResponseDto>>(
        `${this.baseUrl}/process-type-dependencies/filter?idDependency=${idDependency}`,
      ),
    );

    return ApiResultMapper.getData(
      response,
      ProcessTypeDependencyResponseMapper.processTypeListToDomain,
    );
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
