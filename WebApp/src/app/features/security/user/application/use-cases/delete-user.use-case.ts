import { inject, Injectable } from '@angular/core';
import { UserRepository } from '../../domain/repositories/user-repository';

@Injectable({ providedIn: 'root' })
export class DeleteUserUseCase {
  private readonly repo = inject(UserRepository);
 
  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
