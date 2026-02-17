import { inject, Injectable } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { User } from '../../domain/entities/User';
import { UserRepository } from '../../domain/repositories/user-repository';

@Injectable()
export class GetUsersUseCase {
  private repo = inject(UserRepository);

  execute(page: number, size: number): Promise<Page<User>> {
    return this.repo.getAll(page, size);
  }
}
