import { inject, Injectable } from '@angular/core';
import { PermissionRepository } from 'app/features/security/domain/repositories/permission-repository';

@Injectable()
export class DeletePermissionUseCase {
  private repo = inject(PermissionRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
