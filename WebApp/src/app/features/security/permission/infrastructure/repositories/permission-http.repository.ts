import { inject, Injectable } from '@angular/core';
import { HttpClientService } from 'app/core/api/http-client.service';
import { environment } from 'environments/environment';
import { firstValueFrom } from 'rxjs';
import { PermissionDto } from '../dto/permission.dto';
import { PermissionMapper } from '../mappers/permission.mapper';
import { Page } from 'app/shared/domain/page';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { PermissionRepository } from 'app/features/security/domain/repositories/permission-repository';
import { Permission } from 'app/features/security/domain/entities/permission';

@Injectable({ providedIn: 'root' })
export class PermissionHttpRepository implements PermissionRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/Permissions`;

  async getAll(page: number, size: number): Promise<Page<Permission>> {
    const response = await firstValueFrom(
      this.http.get<PaginatedApiResult<PermissionDto>>(`${this.url}/PermissionList`, {
        params: { page, size },
      }),
    );

    return PageMapper.fromApi(response, PermissionMapper.fromDto);
  }

  async getById(id: number): Promise<Permission> {
    const dto = await firstValueFrom(
      this.http.post<PermissionDto>(`${this.url}/GetPermissionByPermissionId`, id),
    );

    return PermissionMapper.fromDto(dto);
  }

  async create(permission: Permission): Promise<Permission> {
    const dto = await firstValueFrom(
      this.http.post<PermissionDto>(
        `${this.url}/PermissionAdd`,
        PermissionMapper.toDto(permission),
      ),
    );

    return PermissionMapper.fromDto(dto);
  }

  async update(permission: Permission): Promise<void> {
    await firstValueFrom(
      this.http.put(`${this.url}/PermissionUpdt`, PermissionMapper.toDto(permission)),
    );
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.url}/PermissionDelete/${id}`));
  }
}
