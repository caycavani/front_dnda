import { Injectable, inject } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { ValidationRepository } from '../../domain/repositories/validation.repository';

@Injectable()
export class AcceptCorrespondenceUseCase {
  private readonly repository = inject(ValidationRepository);

  async execute(id: number): Promise<Result<void, AppError>> {
    const description = `Aceptado el ${new Date().toLocaleString()}`;
    try {
      await this.repository.accept(id, description);
      return Ok(undefined);
    } catch (error: any) {
      return Err({ message: extractHttpError(error) ?? 'Error al aceptar la correspondencia' });
    }
  }
}
