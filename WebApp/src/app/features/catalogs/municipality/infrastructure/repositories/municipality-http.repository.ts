import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { Municipality } from '../../domain/entities/municipality.entity';
import { MunicipalityRepository } from '../../domain/repositories/municipality.repository';
import { MunicipalityResponseDto } from '../dto/municipality.dto';
import { MunicipalityMapper } from '../mappers/municipality.mapper';

@Injectable()
export class MunicipalityHttpRepository implements MunicipalityRepository {
  private readonly http = inject(HttpClientService);
  private readonly url  = `${environment.api.correspondenceManager}/api/v1/municipalities`;

  async findAll(page = 0, size = 10): Promise<Page<Municipality>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<MunicipalityResponseDto>>>(this.url, {
        params: { page, size },
      }),
    );
    return PageMapper.fromApiResult(response, MunicipalityMapper.fromDto);
  }

  async findById(id: number): Promise<Municipality> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<MunicipalityResponseDto>>(`${this.url}/${id}`),
    );
    return ApiResultMapper.getData(response, MunicipalityMapper.fromDto);
  }

  async create(
    data: Omit<Municipality, 'municipalityId' | 'departamentName' | 'stateName'>,
  ): Promise<Municipality> {
    const response = await firstValueFrom(
      this.http.post<ApiResult<MunicipalityResponseDto>>(
        this.url,
        MunicipalityMapper.toCreateDto(data),
      ),
    );
    return ApiResultMapper.getData(response, MunicipalityMapper.fromDto);
  }

  async update(municipality: Municipality): Promise<string> {
    const response = await firstValueFrom(
      this.http.put<ApiResult<string>>(this.url, MunicipalityMapper.toUpdateDto(municipality)),
    );
    return response.Data;
  }

  async remove(id: number): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }
}
