import { Provider } from '@angular/core';
import { UserRepository } from '../domain/repositories/user-repository';
import { UserCatalogRepository } from '../domain/repositories/user-catalog.repository';
import { UserHttpRepository } from '../infrastructure/repositories/user-http.repository';
import { UserCatalogHttpRepository } from '../infrastructure/repositories/user-catalog-http.repository';
import { GetUsersUseCase } from './use-cases/get-modules.use-case';
import { GetUserByIdUseCase } from './use-cases/get-user-by-id.use-case';
import { CreateUserUseCase } from './use-cases/create-user.use-case';
import { UpdateUserUseCase } from './use-cases/update-user.use-case';
import { InactivateUserUseCase } from './use-cases/delete-user.use-case';
import { GetUserCatalogsUseCase } from './use-cases/get-user-catalogs.use-case';
import { AssignRoleToUserUseCase } from './use-cases/assign-role-to-user.use-case';
import { UserFacade } from './facades/user.facade';
import { UserFormViewModel } from './view-models/user-form.viewmodel';
import { UserListViewModel } from './view-models/user-list.viewmodel';

export const USER_PROVIDERS: Provider[] = [
  { provide: UserRepository,        useClass: UserHttpRepository },
  { provide: UserCatalogRepository, useClass: UserCatalogHttpRepository },
  GetUsersUseCase,
  GetUserByIdUseCase,
  CreateUserUseCase,
  UpdateUserUseCase,
  InactivateUserUseCase,
  GetUserCatalogsUseCase,
  AssignRoleToUserUseCase,
  UserFacade,
  UserListViewModel,
  UserFormViewModel,
];
