import { inject, Injectable } from '@angular/core';
import { PermissionRepository } from '../../domain/repositories/permission-repository';

@Injectable()
export class DeletePermissionUseCase {
  private repo = inject(PermissionRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
