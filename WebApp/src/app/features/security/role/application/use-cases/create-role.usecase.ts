import { inject, Injectable } from '@angular/core';
import { Role } from 'app/features/security/domain/entities/role';
import { RoleRepository } from 'app/features/security/domain/repositories/role.repository';

@Injectable({ providedIn: 'root' })
export class CreateRoleUseCase {
  private readonly repo = inject(RoleRepository);

  execute(role: Role) {
    return this.repo.createRole(role);
  }
}
