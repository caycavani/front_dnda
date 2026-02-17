import { inject, Injectable } from '@angular/core';
import { PermissionRepository } from '../../domain/repositories/permission-repository';
import { Permission } from '../../domain/entities/permission';

@Injectable()
export class GetPermissionByIdUseCase {
  private repo = inject(PermissionRepository);

  execute(id: number): Promise<Permission> {
    return this.repo.getById(id);
  }
}
