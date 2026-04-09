import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { AssignmentRepository } from '../../domain/repositories/assignment.repository';

@Injectable()
export class GetAssignmentMailboxUseCase {
  private readonly repository = inject(AssignmentRepository);

  async execute(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    try {
      return Ok(await this.repository.getAll(page, size));
    } catch (error: any) {
      return Err({ message: error?.message ?? 'Error al cargar la bandeja de asignación' });
    }
  }
}
