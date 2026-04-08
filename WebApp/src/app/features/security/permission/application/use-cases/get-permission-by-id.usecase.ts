import { inject, Injectable } from '@angular/core';
import { Permission } from 'app/features/security/domain/entities/permission';
import { PermissionRepository } from 'app/features/security/domain/repositories/permission-repository';

@Injectable({ providedIn: 'root' })
export class GetPermissionByIdUseCase {
  private readonly repo = inject(PermissionRepository);

  execute(id: number): Promise<Permission> {
    return this.repo.getById(id);
  }
}
