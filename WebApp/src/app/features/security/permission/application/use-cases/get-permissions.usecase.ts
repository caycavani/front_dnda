import { inject, Injectable } from '@angular/core';
import { Permission } from 'app/features/security/domain/entities/permission';
import { PermissionRepository } from 'app/features/security/domain/repositories/permission-repository';
import { Page } from 'app/shared/domain/page';

@Injectable({ providedIn: 'root' })
export class GetPermissionsUseCase {
  private readonly repo = inject(PermissionRepository);

  execute(page: number, size: number): Promise<Page<Permission>> {
    return this.repo.getAll(page, size);
  }
}
