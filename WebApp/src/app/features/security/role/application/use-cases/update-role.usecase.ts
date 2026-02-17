import { inject, Injectable } from '@angular/core';
import { Role } from 'app/features/security/domain/entities/role';
import { RoleRepository } from 'app/features/security/domain/repositories/role.repository';

@Injectable()
export class UpdateRoleUseCase {
  private repo = inject(RoleRepository);

  execute(role: Role) {
    return this.repo.updateRole(role);
  }
}
