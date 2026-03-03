import { inject, Injectable } from '@angular/core';
import { Permission } from 'app/features/security/domain/entities/permission';
import { PermissionRepository } from 'app/features/security/domain/repositories/permission-repository';

@Injectable({ providedIn: 'root' })
export class UpdatePermissionUseCase {
  private readonly repo = inject(PermissionRepository);

  execute(permission: Permission): Promise<void> {
    return this.repo.update(permission);
  }
}
