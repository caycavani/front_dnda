import { Injectable, inject } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';
import { OfficialRepository } from 'app/features/correspondence/_shared/domain/repositories/official.repository';

@Injectable()
export class GetOfficialsUseCase {
  private readonly repository = inject(OfficialRepository);

  async execute(dependencyId: number): Promise<Result<Official[], AppError>> {
    try {
      return Ok(await this.repository.getAll(dependencyId));
    } catch (error: any) {
      return Err({ message: extractHttpError(error) ?? 'Error al cargar los funcionarios' });
    }
  }
}
