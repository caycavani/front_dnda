import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { Country } from '../../domain/entities/country.entity';
import { CountryRepository } from '../../domain/repositories/country.repository';
import { CountryResponseDto } from '../dto/country.dto';
import { CountryMapper } from '../mappers/country.mapper';

@Injectable()
export class CountryHttpRepository implements CountryRepository {
  private readonly http = inject(HttpClientService);
  private readonly url  = `${environment.api.correspondenceManager}/api/v1/Countries`;

  async findAll(page = 0, size = 10): Promise<Page<Country>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CountryResponseDto>>>(this.url, {
        params: { page, size },
      }),
    );
    return PageMapper.fromApiResult(response, CountryMapper.fromDto);
  }

  async findById(id: number): Promise<Country> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<CountryResponseDto>>(`${this.url}/${id}`),
    );
    return ApiResultMapper.getData(response, CountryMapper.fromDto);
  }

  async create(data: Omit<Country, 'countryId' | 'stateName'>): Promise<Country> {
    const response = await firstValueFrom(
      this.http.post<ApiResult<CountryResponseDto>>(this.url, CountryMapper.toRequestDto(data)),
    );
    return ApiResultMapper.getData(response, CountryMapper.fromDto);
  }

  async update(country: Country): Promise<string> {
    const response = await firstValueFrom(
      this.http.put<ApiResult<string>>(this.url, CountryMapper.toUpdateDto(country)),
    );
    return response.Data;
  }

  async remove(id: number): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }
}
