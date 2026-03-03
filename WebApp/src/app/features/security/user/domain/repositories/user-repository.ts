import { Page } from 'app/shared/domain/page';
import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { User } from '../entities/user';
import { AssignRoleToUserCommand } from '../../application/commands/assign-role-to-user.command';

export abstract class UserRepository {
  abstract getAll(page: number, size: number): Promise<Page<User>>;
  abstract getById(id: number): Promise<User>;
  abstract create(command: UpsertUserCommand): Promise<User>;
  abstract update(id: number, command: UpsertUserCommand): Promise<void>;
  abstract delete(id: number): Promise<void>;
  abstract assignRole(idUserRol: number | null, command: AssignRoleToUserCommand): Promise<string>;
}
