import { inject, Injectable } from '@angular/core';
import { HttpClientService } from 'app/core/api/http-client.service';
import { environment } from 'environments/environment';
import { Page } from 'app/shared/domain/page';
import { firstValueFrom } from 'rxjs';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { UserMapper } from '../mappers/user.mapper';
import { UserRepository } from '../../domain/repositories/user-repository';
import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { UserDto } from '../dto/user.dto';
import { User } from '../../domain/entities/user';
import { AssignRoleToUserCommand } from '../../application/commands/assign-role-to-user.command';

@Injectable({ providedIn: 'root' })
export class UserHttpRepository implements UserRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}`;
  private readonly urlUser = `${this.url}/users`;
  private readonly urlUserRole = `${this.url}/user-roles`;

  async getAll(page: number, size: number): Promise<Page<User>> {
    const response = await firstValueFrom(
      this.http.get<PaginatedApiResult<UserDto>>(`${this.urlUser}/UserList`, {
        params: { page, size },
      }),
    );

    return PageMapper.fromApi(response, UserMapper.fromDto);
  }

  async getById(id: number): Promise<User> {
    const dto = await firstValueFrom(this.http.post<UserDto>(`${this.urlUser}/GetUserById`, id));

    return UserMapper.fromDto(dto);
  }

  async create(command: UpsertUserCommand): Promise<User> {
    const dto = await firstValueFrom(
      this.http.post<UserDto>(`${this.urlUser}/CreateUser`, UserMapper.commandToUpsertDto(command)),
    );

    return UserMapper.fromDto(dto);
  }

  async update(id: number, command: UpsertUserCommand): Promise<void> {
    await firstValueFrom(
      this.http.put(`${this.urlUser}/UpdateUser/${id}`, UserMapper.commandToUpsertDto(command)),
    );
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.urlUser}/DeleteUser/${id}`));
  }

  async assignRole(userRoleId: number, command: AssignRoleToUserCommand): Promise<string> {
    const dto = {
      UserId: command.userId,
      RolId: command.roleId,
      State: true,
    };

    return await firstValueFrom(this.http.put(`${this.urlUserRole}/${userRoleId}`, dto));
  }
}
