import { inject, Injectable } from '@angular/core';
import { UserRepository } from '../../domain/repositories/user-repository';
import { AssignRoleToUserCommand } from '../commands/assign-role-to-user.command';

@Injectable()
export class AssignRoleToUserUseCase {
  private readonly repo = inject(UserRepository);

  execute(idUser: number | null, command: AssignRoleToUserCommand): Promise<string> {
    return this.repo.assignRole(idUser, command);
  }
}
