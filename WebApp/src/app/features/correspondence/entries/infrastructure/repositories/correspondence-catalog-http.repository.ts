import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';

import { CustomerRef } from '../../domain/references/customer-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';

import { CustomerRefDto } from '../dto/customer-ref.dto';
import { DependencyRefDto } from '../dto/dependency-ref.dto';
import { ProcesTypeRefDto } from '../dto/proces-type-ref.dto';

import { CustomerRefMapper } from '../mappers/customer-ref.mapper';
import { DependencyRefMapper } from '../mappers/dependency-ref.mapper';
import { ProcesTypeRefMapper } from '../mappers/proces-type-ref.mapper';
import { environment } from 'environments/environment';
import { ProcesTypeRef } from '../../domain/references/procesType-ref';

@Injectable({ providedIn: 'root' })
export class CorrespondenceCatalogHttpRepository implements CorrespondenceCatalogRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.api.correspondenceManager}`;

  async getCountries(): Promise<CustomerRef[]> {
    const response = await firstValueFrom(
      this.http.get<CustomerRefDto[]>(`${this.baseUrl}/Customer/CustomerList`),
    );

    return response.map(CustomerRefMapper.toDomain);
  }

  async getDependencies(): Promise<DependencyRef[]> {
    const response = await firstValueFrom(
      this.http.get<DependencyRefDto[]>(`${this.baseUrl}/dependencies/DependencyList`),
    );

    return response.map(DependencyRefMapper.toDomain);
  }

  async getProcesTypes(): Promise<ProcesTypeRef[]> {
    const response = await firstValueFrom(
      this.http.get<ProcesTypeRefDto[]>(`${this.baseUrl}/ProcessTypes/ProcessTypeList`),
    );

    return response.map(ProcesTypeRefMapper.toDomain);
  }
}
