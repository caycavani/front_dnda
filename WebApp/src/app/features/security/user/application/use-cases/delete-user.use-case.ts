import { inject, Injectable } from '@angular/core';
import { UserRepository } from '../../domain/repositories/user-repository';

@Injectable()
export class DeleteUserUseCase {
  private repo = inject(UserRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
