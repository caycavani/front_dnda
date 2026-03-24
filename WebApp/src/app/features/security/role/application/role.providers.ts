import { Provider } from '@angular/core';
import { RoleRepository } from '../../domain/repositories/role.repository';
import { UpdateRoleUseCase } from './use-cases/update-role.usecase';
import { CreateRoleUseCase } from './use-cases/create-role.usecase';
import { DeleteRoleUseCase } from './use-cases/delete-role.usecase';
import { GetRoleUseCase } from './use-cases/get-role.usecase';
import { GetRolesUseCase } from './use-cases/get-roles.usecase';
import { UpdateRolePermissionsUseCase } from './use-cases/update-role-permissions.usecase';
import { RoleFacade } from './facades/role.facade';
import { RoleModalViewModel } from './view-models/role-modal.viewmodel';
import { RoleListViewModel } from './view-models/role-list.viewmodel';
import { RoleHttpRepository } from '../infrastructure/repositories/role-http.repository';

export const ROLE_PROVIDERS: Provider[] = [
  // Repositorios — solo los de este feature
  { provide: RoleRepository, useClass: RoleHttpRepository },

  // UseCases
  UpdateRoleUseCase,
  CreateRoleUseCase,
  DeleteRoleUseCase,
  GetRoleUseCase,
  GetRolesUseCase,
  UpdateRolePermissionsUseCase,

  // Facade y ViewModel
  RoleFacade,
  RoleModalViewModel,
  RoleListViewModel,
];
