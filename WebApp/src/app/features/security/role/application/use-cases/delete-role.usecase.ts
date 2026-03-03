import { inject, Injectable } from '@angular/core';
import { RoleRepository } from 'app/features/security/domain/repositories/role.repository';

@Injectable({ providedIn: 'root' })
export class DeleteRoleUseCase {
  private readonly repo = inject(RoleRepository);

  execute(id: number) {
    return this.repo.deleteRole(id);
  }
}
