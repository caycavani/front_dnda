import { inject, Injectable } from '@angular/core';
import { PermissionRepository } from 'app/features/security/domain/repositories/permission-repository';

@Injectable({ providedIn: 'root' })
export class DeletePermissionUseCase {
  private readonly repo = inject(PermissionRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
