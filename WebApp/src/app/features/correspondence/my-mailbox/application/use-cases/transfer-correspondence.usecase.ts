import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { MyMailboxRepository } from '../../domain/repositories/my-mailbox.repository';

// TODO: ampliar firma cuando se defina el flujo completo de transferencia con backend
@Injectable()
export class TransferCorrespondenceUseCase {
  private readonly repository = inject(MyMailboxRepository);

  async execute(correspondenceId: number): Promise<Result<void, AppError>> {
    try {
      await this.repository.transfer(correspondenceId);
      return Ok(undefined);
    } catch (error: any) {
      return Err({ message: error?.message ?? 'Error al transferir la correspondencia' });
    }
  }
}
