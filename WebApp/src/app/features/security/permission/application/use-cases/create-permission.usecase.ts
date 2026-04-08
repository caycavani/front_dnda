import { inject, Injectable } from '@angular/core';
import { Permission } from 'app/features/security/domain/entities/permission';
import { PermissionRepository } from 'app/features/security/domain/repositories/permission-repository';

@Injectable({ providedIn: 'root' })
export class CreatePermissionUseCase {
  private readonly repo = inject(PermissionRepository);

  execute(permission: Permission): Promise<Permission> {
    return this.repo.create(permission);
  }
}
