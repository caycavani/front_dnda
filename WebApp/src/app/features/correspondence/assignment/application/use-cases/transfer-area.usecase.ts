import { Injectable, inject } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { AssignmentRepository } from '../../domain/repositories/assignment.repository';

@Injectable()
export class TransferAreaUseCase {
  private readonly repository = inject(AssignmentRepository);

  async execute(
    correspondenceIds: number[],
    toUserId: number,
    comments: string,
    fromDependencyId: number,
    toDependencyId: number,
  ): Promise<Result<void, AppError>> {
    try {
      await this.repository.transfer(correspondenceIds, toUserId, comments, fromDependencyId, toDependencyId);
      return Ok(undefined);
    } catch (error: any) {
      return Err({ message: extractHttpError(error) ?? 'Error al transferir la correspondencia' });
    }
  }
}
