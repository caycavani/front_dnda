import { inject, Injectable } from '@angular/core';
import { PermissionRepository } from '../../domain/repositories/permission-repository';
import { Permission } from '../../domain/entities/permission';

@Injectable()
export class UpdatePermissionUseCase {
  private repo = inject(PermissionRepository);

  execute(permission: Permission): Promise<void> {
    return this.repo.update(permission);
  }
}
