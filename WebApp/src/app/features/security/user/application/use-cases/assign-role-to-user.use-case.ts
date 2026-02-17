import { inject, Injectable } from '@angular/core';
import { UserRepository } from '../../domain/repositories/user-repository';
import { AssignRoleToUserCommand } from '../commands/assign-role-to-user.command';

@Injectable({ providedIn: 'root' })
export class AssignRoleToUserUseCase {
  private repo = inject(UserRepository);

  execute(idUser: number, command: AssignRoleToUserCommand) {
    return this.repo.assignRole(idUser, command);
  }
}
