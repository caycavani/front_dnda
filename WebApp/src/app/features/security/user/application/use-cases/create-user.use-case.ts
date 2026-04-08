import { inject, Injectable } from '@angular/core';
import { User } from '../../domain/entities/user';
import { UpsertUserCommand } from '../commands/upsert-user.command';
import { UserRepository } from '../../domain/repositories/user-repository';

@Injectable({ providedIn: 'root' })
export class CreateUserUseCase {
  private readonly repo = inject(UserRepository);

  execute(user: UpsertUserCommand): Promise<User> {
    return this.repo.create(user);
  }
}
