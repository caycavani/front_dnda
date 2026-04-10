import { Injectable, inject } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { AssignmentRepository } from '../../domain/repositories/assignment.repository';

@Injectable()
export class AssignToOfficialUseCase {
  private readonly repository = inject(AssignmentRepository);

  async execute(correspondenceIds: number[], officialId: number, observation: string): Promise<Result<void, AppError>> {
    try {
      await this.repository.assign(correspondenceIds, officialId, observation);
      return Ok(undefined);
    } catch (error: any) {
      return Err({ message: extractHttpError(error) ?? 'Error al asignar la correspondencia' });
    }
  }
}
