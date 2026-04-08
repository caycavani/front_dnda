import { inject, Injectable } from '@angular/core';
import { User } from '../../domain/entities/user';
import { UserRepository } from '../../domain/repositories/user-repository';

@Injectable({ providedIn: 'root' })
export class GetUserByIdUseCase {
  private readonly repo = inject(UserRepository);

  execute(id: number): Promise<User> {
    return this.repo.getById(id);
  }
}
