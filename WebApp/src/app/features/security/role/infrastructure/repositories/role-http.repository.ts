import { inject, Injectable } from '@angular/core';
import { HttpClientService } from 'app/core/api/http-client.service';
import { environment } from 'environments/environment';
import { firstValueFrom } from 'rxjs';
import { RoleMapper } from '../mappers/role.mapper';
import { Page } from 'app/shared/domain/page';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { RoleWithPermissionsDto } from '../dto/role-with-permissions.dto';
import { RoleRepository } from 'app/features/security/domain/repositories/role.repository';
import { Role } from 'app/features/security/domain/entities/role';
import { RoleDto } from '../dto/role.dto';

@Injectable({ providedIn: 'root' })
export class RoleHttpRepository implements RoleRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.auth}`;
  private readonly urlRole = `${this.url}/roles`;
  private readonly urlRolePermission = `${this.url}/roles-permission`;

  async getRoles(page: number, size: number): Promise<Page<Role>> {
    const response = await firstValueFrom(
      this.http.get<PaginatedApiResult<RoleDto>>(`${this.urlRole}`, { params: { page, size } }),
    );

    return PageMapper.fromApi(response, RoleMapper.fromDto);
  }

  async getRole(id: number): Promise<Role> {
    const response = await firstValueFrom(
      this.http.get<RoleWithPermissionsDto>(`${this.urlRole}/${id}`),
    );

    return RoleMapper.fromWithPermissionsDto(response);
  }

  async createRole(role: Role): Promise<Role> {
    const dto = RoleMapper.toDto(role);

    const response = await firstValueFrom(this.http.post<RoleDto>(`${this.urlRole}`, dto));

    return RoleMapper.fromDto(response);
  }

  async updateRole(role: Role): Promise<void> {
    await firstValueFrom(this.http.put(`${this.urlRole}/${role.id}`, RoleMapper.toDto(role)));
  }

  async deleteRole(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.urlRole}/${id}`));
  }

  async updatePermissions(roleId: number, permissionIds: number[]): Promise<void> {
    await firstValueFrom(this.http.put(`${this.urlRolePermission}/${roleId}`, { permissionIds }));
  }
}
