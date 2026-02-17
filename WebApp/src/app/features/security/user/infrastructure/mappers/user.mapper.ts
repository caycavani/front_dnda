import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { User } from '../../domain/entities/user';
import { CountryRef } from '../../domain/references/country-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { RoleRef } from '../../domain/references/role-ref';
import { UserUpsertRequestDto } from '../dto/user-upsert-request.dto';
import { UserDto } from '../dto/user.dto';
import { UserStatusMapper } from './user-status.mapper';

export class UserMapper {
  static fromDto(dto: UserDto): User {
    return new User(
      dto.Id,
      dto.fullName,
      dto.lastName,
      dto.secondLastName,
      dto.Username,
      dto.Email,
      new CountryRef(dto.Country.Id, dto.Country.Name),
      new DependencyRef(dto.Dependency.Id, dto.Dependency.Name),
      dto.Role ? new RoleRef(dto.Role.Id, dto.Role.Name) : null,
      UserStatusMapper.fromDto(dto.Status),
    );
  }

  static commandToUpsertDto(cmd: UpsertUserCommand): UserUpsertRequestDto {
    return {
      FullName: cmd.fullName ?? null,
      LastName: cmd.lastName ?? null,
      SecondLastName: cmd.secondLastName ?? null,
      Username: cmd.username ?? null,
      Password: cmd.password ?? null,
      Email: cmd.email,
      CountryId: cmd.countryId ?? null,
      DependencyId: cmd.dependencyId ?? null,
      Status: cmd.status ? UserStatusMapper.toDto(cmd.status) : null,
      ExpirationDate: cmd.expirationDate ? cmd.expirationDate.toISOString() : null,
    };
  }
}
