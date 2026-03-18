import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { CorrespondenceDto } from '../dto/correspondence.dto';
import { CorrespondenceMapper } from '../mappers/correspondence.mapper';
import { CorrespondenceEntryMapper } from '../mappers/correspondence-entry.mapper';

@Injectable()
export class CorrespondenceHttpRepository implements CorrespondenceRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/correspondence`;

  async createTwo(request: CorrespondenceRequest): Promise<Correspondence> {
    const formData = CorrespondenceEntryMapper.toFormData(request);

    // Log temporal para verificar
    console.log('--- FormData entries ---');
    formData.forEach((value, key) => {
      if (value instanceof File) {
        console.log(key, '→ File:', value.name, value.size, 'bytes');
      } else {
        console.log(key, '→', value);
      }
    });
    console.log('------------------------');

    const response = (
      await firstValueFrom(this.http.post<ApiResult<Correspondence>>(this.url, formData))
    ).Data;
    return response;
  }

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
