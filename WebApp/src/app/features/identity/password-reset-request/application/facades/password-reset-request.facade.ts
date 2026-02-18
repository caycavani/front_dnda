import { Injectable, inject } from '@angular/core';
import { RequestPasswordResetUseCase } from '../use-cases/request-reset.usecase';

@Injectable()
export class PasswordResetRequestFacade {
  private requestReset = inject(RequestPasswordResetUseCase);

  request(email: string): Promise<void> {
    return this.requestReset.execute(email);
  }
}
