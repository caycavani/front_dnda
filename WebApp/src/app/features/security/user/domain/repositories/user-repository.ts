import { Page } from 'app/shared/domain/page';
import { AssignRoleToUserCommand } from '../../application/commands/assign-role-to-user.command';
import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { User } from '../entities/user';

export abstract class UserRepository {
  abstract getAll(page: number, size: number, username?: string): Promise<Page<User>>;
  abstract getById(id: number): Promise<User>;
  abstract create(command: UpsertUserCommand): Promise<User>;
  abstract update(id: number, command: UpsertUserCommand): Promise<void>;
  abstract inactivate(id: number): Promise<void>;
  abstract assignRole(idUserRol: number | null, command: AssignRoleToUserCommand): Promise<string>;
}
