import { inject, Injectable } from '@angular/core';
import { RoleRepository } from 'app/features/security/domain/repositories/role.repository';

@Injectable({ providedIn: 'root' })
export class GetRolesUseCase {
  private readonly repo = inject(RoleRepository);
  execute(page: number, size: number) {
    return this.repo.getRoles(page, size);
  }
}
