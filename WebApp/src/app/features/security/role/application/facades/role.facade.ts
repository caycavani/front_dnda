import { inject, Injectable } from '@angular/core';
import { GetRolesUseCase } from '../use-cases/get-roles.usecase';
import { GetRoleUseCase } from '../use-cases/get-role.usecase';
import { UpdateRolePermissionsUseCase } from '../use-cases/update-role-permissions.usecase';
import { CreateRoleUseCase } from '../use-cases/create-role.usecase';
import { UpdateRoleUseCase } from '../use-cases/update-role.usecase';
import { DeleteRoleUseCase } from '../use-cases/delete-role.usecase';
import { Role } from 'app/features/security/domain/entities/role';

@Injectable({ providedIn: 'root' })
export class RoleFacade {
  private readonly getRoles = inject(GetRolesUseCase);
  private readonly getRole = inject(GetRoleUseCase);
  private readonly createRoleUC = inject(CreateRoleUseCase);
  private readonly updateRoleUC = inject(UpdateRoleUseCase);
  private readonly deleteRoleUC = inject(DeleteRoleUseCase);
  private readonly updatePermissionsUC = inject(UpdateRolePermissionsUseCase);

  getRolesList(page: number, size: number) {
    return this.getRoles.execute(page, size);
  }

  getRoleDetail(id: number) {
    return this.getRole.execute(id);
  }

  createRole(role: Role) {
    return this.createRoleUC.execute(role);
  }

  updateRole(role: Role) {
    return this.updateRoleUC.execute(role);
  }

  deleteRole(id: number) {
    return this.deleteRoleUC.execute(id);
  }

  updateRolePermissions(roleId: number, permissions: number[]) {
    return this.updatePermissionsUC.execute(roleId, permissions);
  }
}
