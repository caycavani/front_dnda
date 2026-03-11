import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from 'environments/environment';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { CorrespondenceDto } from '../dto/correspondence.dto';
import { CorrespondenceMapper } from '../mappers/correspondence.mapper';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { Page } from 'app/shared/domain/page';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';

@Injectable()
export class CorrespondenceHttpRepository implements CorrespondenceRepository {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.api.correspondenceManager}/correspondence`;

  async getAll(page: number, size: number): Promise<Page<Correspondence>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CorrespondenceDto>>>(`${this.url}`, {
        params: { page, size },
      }),
    );

    return PageMapper.fromApiResult(response, CorrespondenceMapper.toDomain);
  }

  async getById(id: number): Promise<Correspondence> {
    const response = await firstValueFrom(
      this.http.post<ApiResult<CorrespondenceDto>>(`${this.url}/${id}`, id),
    );

    return ApiResultMapper.getData(response, CorrespondenceMapper.toDomain);
  }

  async create(data: FormData): Promise<Correspondence> {
    const response = await firstValueFrom(
      this.http.post<ApiResult<CorrespondenceDto>>(this.url, data),
    );
    return ApiResultMapper.getData(response, CorrespondenceMapper.toDomain);
  }

  async update(data: FormData): Promise<void> {
    await firstValueFrom(this.http.put<void>(`${this.url}/CorrespondenceUpdt`, data));
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }

  async searchMailbox(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    const response = await firstValueFrom(
      this.http.get<CorrespondenceDto[]>(`${this.url}/mailbox`, {
        params: {
          field,
          value,
        },
      }),
    );

    return response.map((dto) => CorrespondenceMapper.toDomain(dto));
  }

  async getByStatus(status: number): Promise<Correspondence[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<CorrespondenceDto[]>>(`${this.url}/report/${status}`),
    );

    return ApiResultMapper.getDataList(response, CorrespondenceMapper.toDomain);
  }
}
