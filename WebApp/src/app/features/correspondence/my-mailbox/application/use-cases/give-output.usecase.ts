import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { MyMailboxRepository } from '../../domain/repositories/my-mailbox.repository';

@Injectable()
export class GiveOutputUseCase {
  private readonly repository = inject(MyMailboxRepository);

  async execute(correspondenceIds: number[], observations: string): Promise<Result<void, AppError>> {
    try {
      await this.repository.giveOutput(correspondenceIds, observations);
      return Ok(undefined);
    } catch (error: any) {
      return Err({ message: error?.message ?? 'Error al dar salida a la correspondencia' });
    }
  }
}
