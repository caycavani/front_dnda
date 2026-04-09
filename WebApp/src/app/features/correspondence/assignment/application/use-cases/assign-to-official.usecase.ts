import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { AssignmentRepository } from '../../domain/repositories/assignment.repository';

@Injectable()
export class AssignToOfficialUseCase {
  private readonly repository = inject(AssignmentRepository);

  async execute(correspondenceIds: number[], officialId: number): Promise<Result<void, AppError>> {
    try {
      await this.repository.assign(correspondenceIds, officialId);
      return Ok(undefined);
    } catch (error: any) {
      return Err({ message: error?.message ?? 'Error al asignar la correspondencia' });
    }
  }
}
