import { Injectable, inject } from '@angular/core';
import { GetPermissionByIdUseCase } from '../use-cases/get-permission-by-id.usecase';
import { CreatePermissionUseCase } from '../use-cases/create-permission.usecase';
import { UpdatePermissionUseCase } from '../use-cases/update-permission.usecase';
import { DeletePermissionUseCase } from '../use-cases/delete-permission.usecase';
import { GetPermissionsUseCase } from '../use-cases/get-permissions.usecase';
import { Page } from 'app/shared/domain/page';
import { Permission } from 'app/features/security/domain/entities/permission';

@Injectable({ providedIn: 'root' })
export class PermissionFacade {
  private readonly getPermissions = inject(GetPermissionsUseCase);
  private readonly getById = inject(GetPermissionByIdUseCase);
  private readonly create = inject(CreatePermissionUseCase);
  private readonly update = inject(UpdatePermissionUseCase);
  private readonly delete = inject(DeletePermissionUseCase);

  getPermissionsList(page: number, size: number): Promise<Page<Permission>> {
    return this.getPermissions.execute(page, size);
  }
  getPermission(id: number): Promise<Permission> {
    return this.getById.execute(id);
  }

  createPermission(Permission: Permission): Promise<Permission> {
    return this.create.execute(Permission);
  }

  updatePermission(Permission: Permission): Promise<void> {
    return this.update.execute(Permission);
  }

  deletePermission(id: number): Promise<void> {
    return this.delete.execute(id);
  }
}
