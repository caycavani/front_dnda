import { inject, Injectable } from '@angular/core';
import { UserRepository } from '../../domain/repositories/user-repository';

@Injectable()
export class InactivateUserUseCase {
  private readonly repo = inject(UserRepository);

  execute(id: number): Promise<void> {
    return this.repo.inactivate(id);
  }
}
