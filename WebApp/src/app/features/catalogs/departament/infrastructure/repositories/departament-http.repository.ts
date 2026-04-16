import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { Departament } from '../../domain/entities/departament.entity';
import { DepartamentRepository } from '../../domain/repositories/departament.repository';
import { DepartamentResponseDto } from '../dto/departament.dto';
import { DepartamentMapper } from '../mappers/departament.mapper';

@Injectable()
export class DepartamentHttpRepository implements DepartamentRepository {
  private readonly http = inject(HttpClientService);
  private readonly url  = `${environment.api.correspondenceManager}/api/v1/Departaments`;

  async findAll(page = 0, size = 10): Promise<Page<Departament>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<DepartamentResponseDto>>>(this.url, {
        params: { page, size },
      }),
    );
    return PageMapper.fromApiResult(response, DepartamentMapper.fromDto);
  }

  async findById(id: number): Promise<Departament> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<DepartamentResponseDto>>(`${this.url}/${id}`),
    );
    return ApiResultMapper.getData(response, DepartamentMapper.fromDto);
  }

  async create(
    data: Omit<Departament, 'departamentId' | 'countryName' | 'stateName'>,
  ): Promise<Departament> {
    const response = await firstValueFrom(
      this.http.post<ApiResult<DepartamentResponseDto>>(
        this.url,
        DepartamentMapper.toCreateDto(data),
      ),
    );
    return ApiResultMapper.getData(response, DepartamentMapper.fromDto);
  }

  async update(departament: Departament): Promise<string> {
    const response = await firstValueFrom(
      this.http.put<ApiResult<string>>(this.url, DepartamentMapper.toUpdateDto(departament)),
    );
    return response.Data;
  }

  async remove(id: number): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }
}
