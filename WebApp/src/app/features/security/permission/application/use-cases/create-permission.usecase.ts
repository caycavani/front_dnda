import { inject, Injectable } from '@angular/core';
import { PermissionRepository } from '../../domain/repositories/permission-repository';
import { Permission } from '../../domain/entities/permission';

@Injectable()
export class CreatePermissionUseCase {
  private repo = inject(PermissionRepository);

  execute(permission: Permission): Promise<Permission> {
    return this.repo.create(permission);
  }
}
