import { inject, Injectable } from '@angular/core';
import { UpsertUserCommand } from '../commands/upsert-user.command';
import { UserRepository } from '../../domain/repositories/user-repository';

@Injectable({ providedIn: 'root' })
export class UpdateUserUseCase {
  private readonly repo = inject(UserRepository);

  execute(id: number, user: UpsertUserCommand): Promise<void> {
    return this.repo.update(id, user);
  }
}
