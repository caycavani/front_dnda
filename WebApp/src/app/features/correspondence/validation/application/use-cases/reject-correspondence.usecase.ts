import { Injectable, inject } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { ValidationRepository } from '../../domain/repositories/validation.repository';

@Injectable()
export class RejectCorrespondenceUseCase {
  private readonly repository = inject(ValidationRepository);

  async execute(id: number, reason: string): Promise<Result<void, AppError>> {
    try {
      await this.repository.reject(id, reason);
      return Ok(undefined);
    } catch (error: any) {
      return Err({ message: extractHttpError(error) ?? 'Error al rechazar la correspondencia' });
    }
  }
}
