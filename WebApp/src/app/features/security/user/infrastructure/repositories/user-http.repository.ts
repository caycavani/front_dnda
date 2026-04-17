import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { HttpClientService } from 'app/core/api/http-client.service';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { Page } from 'app/shared/domain/page';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { AssignRoleToUserCommand } from '../../application/commands/assign-role-to-user.command';
import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { UserRepository } from '../../domain/repositories/user-repository';
import { User } from '../../domain/entities/user';
import { UserDto } from '../dto/user.dto';
import { UserMapper } from '../mappers/user.mapper';

@Injectable()
export class UserHttpRepository implements UserRepository {
  private readonly http        = inject(HttpClientService);
  private readonly urlUser     = `${environment.api.auth}/auth/api/v1/users`;
  private readonly urlUserRole = `${environment.api.auth}/auth/api/v1/user-roles`;

  async getAll(page: number, size: number, username?: string): Promise<Page<User>> {
    const params: Record<string, any> = { page, size };
    if (username) params['username'] = username;
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<UserDto>>>(this.urlUser, { params }),
    );
    return PageMapper.fromApiResult(response, UserMapper.fromDto);
  }

  async getById(id: number): Promise<User> {
    const dto = await firstValueFrom(this.http.get<UserDto>(`${this.urlUser}/${id}`));
    return UserMapper.fromDto(dto);
  }

  async create(command: UpsertUserCommand): Promise<User> {
    const request = UserMapper.commandToUpsertDto(command);
    request.Status = 1;
    console.log(request);
    const response = await firstValueFrom(
      this.http.post<ApiResult<UserDto>>(this.urlUser, request),
    );
    return UserMapper.fromDto(response.Data);
  }

  async update(id: number, command: UpsertUserCommand): Promise<void> {
    await firstValueFrom(
      this.http.put(`${this.urlUser}/${id}`, UserMapper.commandToUpsertDto(command)),
    );
  }

  async inactivate(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.urlUser}/${id}/inactivate`));
  }

  async assignRole(idUserRol: number | null, command: AssignRoleToUserCommand): Promise<string> {
    const dto = { UserId: command.userId, RolId: command.roleId, State: true };
    return await firstValueFrom(this.http.put(`${this.urlUserRole}/${idUserRol}`, dto));
  }
}
