import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { Official } from '../../domain/entities/official';
import { OfficialRepository } from '../../domain/repositories/official.repository';

@Injectable()
export class GetOfficialsUseCase {
  private readonly repository = inject(OfficialRepository);

  async execute(): Promise<Result<Official[], AppError>> {
    try {
      return Ok(await this.repository.getAll());
    } catch (error: any) {
      return Err({ message: error?.message ?? 'Error al cargar los funcionarios' });
    }
  }
}
