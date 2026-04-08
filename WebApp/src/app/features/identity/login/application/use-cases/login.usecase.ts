import { Injectable, inject } from '@angular/core';
import { AuthRepository } from '../../domain/repositories/auth.repository';

@Injectable({ providedIn: 'root' })
export class LoginUseCase {
  private readonly repo = inject(AuthRepository);

  async execute(username: string, password: string): Promise<string> {
    return this.repo.login(username, password);
  }
}
