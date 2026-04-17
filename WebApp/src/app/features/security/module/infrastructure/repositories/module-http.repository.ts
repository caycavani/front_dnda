import { inject, Injectable } from '@angular/core';
import { ModuleRepository } from '../../domain/repositories/module-repository';
import { HttpClientService } from 'app/core/api/http-client.service';
import { environment } from 'environments/environment';
import { Page } from 'app/shared/domain/page';
import { firstValueFrom } from 'rxjs';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { ModuleDto } from '../dto/module.dto';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { ModuleMapper } from '../mappers/module.mapper';
import { Module } from '../../domain/entities/module';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';

@Injectable({ providedIn: 'root' })
export class ModuleHttpRepository implements ModuleRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.auth}/auth/api/v1/modules`;

  async getAll(page: number, size: number): Promise<Page<Module>> {
    const response = await firstValueFrom(
      this.http.get<PaginatedApiResult<ModuleDto>>(`${this.url}`, {
        params: { page, size },
      }),
    );

    return PageMapper.fromApi(response, ModuleMapper.fromDto);
  }

  async getById(id: number): Promise<Module> {
    const response = await firstValueFrom(this.http.get<ApiResult<ModuleDto>>(`${this.url}/${id}`));
    return ApiResultMapper.getData(response, ModuleMapper.fromDto);
  }

  async create(module: Module): Promise<Module> {
    const dto = await firstValueFrom(
      this.http.post<ModuleDto>(`${this.url}`, ModuleMapper.toCreateDto(module)),
    );
    return ModuleMapper.fromDto(dto);
  }

  async update(module: Module): Promise<void> {
    await firstValueFrom(
      this.http.put(`${this.url}/${module.id}`, ModuleMapper.toCreateDto(module)),
    );
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.url}/DeleteModule/${id}`));
  }
}
