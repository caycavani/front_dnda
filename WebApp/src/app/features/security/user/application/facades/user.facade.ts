import { inject, Injectable } from '@angular/core';
import { GetUsersUseCase } from '../use-cases/get-modules.use-case';
import { GetUserByIdUseCase } from '../use-cases/get-user-by-id.use-case';
import { CreateUserUseCase } from '../use-cases/create-user.use-case';
import { UpdateUserUseCase } from '../use-cases/update-user.use-case';
import { DeleteUserUseCase } from '../use-cases/delete-user.use-case';
import { UpsertUserCommand } from '../commands/upsert-user.command';
import { GetUserCatalogsUseCase } from '../use-cases/get-user-catalogs.use-case';
import { AssignRoleToUserUseCase } from '../use-cases/assign-role-to-user.use-case';
import { AssignRoleToUserCommand } from '../commands/assign-role-to-user.command';

@Injectable({ providedIn: 'root' })
export class UserFacade {
  private getUsersUseCase = inject(GetUsersUseCase);
  private getUserByIdUseCase = inject(GetUserByIdUseCase);
  private createUserUseCase = inject(CreateUserUseCase);
  private updateUserUseCase = inject(UpdateUserUseCase);
  private deleteUserUseCase = inject(DeleteUserUseCase);
  private getUserCatalogsUseCase = inject(GetUserCatalogsUseCase);
  private assignRoleUseCase = inject(AssignRoleToUserUseCase);

  getAll(page: number, size: number) {
    return this.getUsersUseCase.execute(page, size);
  }

  getById(id: number) {
    return this.getUserByIdUseCase.execute(id);
  }

  create(user: UpsertUserCommand) {
    return this.createUserUseCase.execute(user);
  }

  update(id: number, user: UpsertUserCommand) {
    return this.updateUserUseCase.execute(id, user);
  }

  delete(id: number) {
    return this.deleteUserUseCase.execute(id);
  }

  getCatalogs() {
    return this.getUserCatalogsUseCase.execute();
  }

  assignRole(idUser: number, command: AssignRoleToUserCommand) {
    return this.assignRoleUseCase.execute(idUser, command);
  }
}
