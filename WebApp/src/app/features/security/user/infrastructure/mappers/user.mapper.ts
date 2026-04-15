import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { User } from '../../domain/entities/user';
import { CountryRef } from '../../domain/references/country-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { PositionRef } from '../../domain/references/position-ref';
import { RoleRef } from '../../domain/references/role-ref';
import { UserUpsertRequestDto } from '../dto/user-upsert-request.dto';
import { UserDto } from '../dto/user.dto';
import { UserStatusMapper } from './user-status.mapper';

export class UserMapper {
  static fromDto(dto: UserDto): User {
    return new User(
      dto.Id,
      dto.FullName,
      dto.LastName,
      dto.SecondLastName,
      dto.Username,
      dto.Email,
      dto.AuthSource,
      new CountryRef(dto.Country.CountryId, dto.Country.Name ?? ''),
      new DependencyRef(dto.Dependency.DependencyId, dto.Dependency.Name ?? ''),
      dto.Role ? new RoleRef(dto.Role.Id, dto.Role.Name ?? '') : null,
      dto.Position ? new PositionRef(dto.Position.Id, dto.Position.Name) : null,
      UserStatusMapper.fromDto(dto.Status),
    );
  }

  static commandToUpsertDto(cmd: UpsertUserCommand): UserUpsertRequestDto {
    const dto: UserUpsertRequestDto = {
      FullName: cmd.fullName ?? null,
      LastName: cmd.lastName ?? null,
      SecondLastName: cmd.secondLastName ?? null,
      Username: cmd.username ?? null,
      Password: cmd.password ?? null,
      Email: cmd.email,
      CountryId: cmd.countryId ?? null,
      DependencyId: cmd.dependencyId ?? null,
      PositionId: cmd.positionId ?? null,
      Status: cmd.status ? UserStatusMapper.toDto(cmd.status) : null,
    };

    if (cmd.expirationDate) {
      dto.ExpirationDate = cmd.expirationDate.toISOString();
    }

    return dto;
  }
}
