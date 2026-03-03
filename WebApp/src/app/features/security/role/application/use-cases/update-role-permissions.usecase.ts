import { inject, Injectable } from '@angular/core';
import { RoleRepository } from 'app/features/security/domain/repositories/role.repository';

@Injectable({ providedIn: 'root' })
export class UpdateRolePermissionsUseCase {
  private readonly repo = inject(RoleRepository);
  execute(roleId: number, permissions: number[]) {
    return this.repo.updatePermissions(roleId, permissions);
  }
}
