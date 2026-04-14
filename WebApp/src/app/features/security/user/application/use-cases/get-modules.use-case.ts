import { inject, Injectable } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { UserRepository } from '../../domain/repositories/user-repository';
import { User } from '../../domain/entities/user';

@Injectable()
export class GetUsersUseCase {
  private readonly repo = inject(UserRepository);

  execute(page: number, size: number, username?: string): Promise<Page<User>> {
    return this.repo.getAll(page, size, username);
  }
}
