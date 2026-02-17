import { inject, Injectable } from '@angular/core';
import { RoleRepository } from 'app/features/security/domain/repositories/role.repository';

@Injectable()
export class UpdateRolePermissionsUseCase {
  private repo = inject(RoleRepository);
  execute(roleId: number, permissions: number[]) {
    return this.repo.updatePermissions(roleId, permissions);
  }
}
