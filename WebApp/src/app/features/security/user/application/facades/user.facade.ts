import { inject, Injectable } from '@angular/core';
import { AssignRoleToUserCommand } from '../commands/assign-role-to-user.command';
import { UpsertUserCommand } from '../commands/upsert-user.command';
import { AssignRoleToUserUseCase } from '../use-cases/assign-role-to-user.use-case';
import { CreateUserUseCase } from '../use-cases/create-user.use-case';
import { InactivateUserUseCase } from '../use-cases/delete-user.use-case';
import { GetUserCatalogsUseCase } from '../use-cases/get-user-catalogs.use-case';
import { GetUserByIdUseCase } from '../use-cases/get-user-by-id.use-case';
import { GetUsersUseCase } from '../use-cases/get-modules.use-case';
import { UpdateUserUseCase } from '../use-cases/update-user.use-case';

@Injectable()
export class UserFacade {
  private readonly getUsersUseCase    = inject(GetUsersUseCase);
  private readonly getUserByIdUseCase = inject(GetUserByIdUseCase);
  private readonly createUserUseCase  = inject(CreateUserUseCase);
  private readonly updateUserUseCase  = inject(UpdateUserUseCase);
  private readonly inactivateUseCase  = inject(InactivateUserUseCase);
  private readonly getCatalogsUseCase = inject(GetUserCatalogsUseCase);
  private readonly assignRoleUseCase  = inject(AssignRoleToUserUseCase);

  getAll(page: number, size: number, username?: string) { return this.getUsersUseCase.execute(page, size, username); }
  getById(id: number)                              { return this.getUserByIdUseCase.execute(id); }
  create(user: UpsertUserCommand)                  { return this.createUserUseCase.execute(user); }
  update(id: number, user: UpsertUserCommand)      { return this.updateUserUseCase.execute(id, user); }
  inactivate(id: number)                           { return this.inactivateUseCase.execute(id); }
  getCatalogs()                                    { return this.getCatalogsUseCase.execute(); }
  assignRole(idUser: number | null, cmd: AssignRoleToUserCommand) { return this.assignRoleUseCase.execute(idUser, cmd); }
}
