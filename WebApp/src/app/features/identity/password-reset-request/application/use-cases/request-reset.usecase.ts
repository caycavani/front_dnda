import { Injectable, inject } from '@angular/core';
import { PasswordResetRepository } from '../../domain/repositories/password-reset.repository';

@Injectable({ providedIn: 'root' })
export class RequestPasswordResetUseCase {
  private readonly repo = inject(PasswordResetRepository);

  execute(email: string): Promise<void> {
    return this.repo.request(email);
  }
}
