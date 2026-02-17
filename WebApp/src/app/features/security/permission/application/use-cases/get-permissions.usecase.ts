import { inject, Injectable } from '@angular/core';
import { PermissionRepository } from '../../domain/repositories/permission-repository';
import { Permission } from '../../domain/entities/permission';
import { Page } from 'app/shared/domain/page';

@Injectable()
export class GetPermissionsUseCase {
  private repo = inject(PermissionRepository);

  execute(page: number, size: number): Promise<Page<Permission>> {
    return this.repo.getAll(page, size);
  }
}
