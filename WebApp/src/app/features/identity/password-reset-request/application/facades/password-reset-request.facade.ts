import { Injectable, inject } from '@angular/core';
import { RequestPasswordResetUseCase } from '../use-cases/request-reset.usecase';

@Injectable({ providedIn: 'root' })
export class PasswordResetRequestFacade {
  private readonly requestReset = inject(RequestPasswordResetUseCase);

  request(email: string): Promise<void> {
    return this.requestReset.execute(email);
  }
}
