import { Injectable, inject } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { ValidationRepository } from '../../domain/repositories/validation.repository';

@Injectable()
export class ExternalDispatchUseCase {
  private readonly repository = inject(ValidationRepository);

  async execute(
    correspondenceId: number,
    destinataryUserId: number,
    comments: string,
    origenDependencyId: number,
    destinataryDependencyId: number,
  ): Promise<Result<void, AppError>> {
    try {
      await this.repository.externalDispatch(
        correspondenceId,
        destinataryUserId,
        comments,
        origenDependencyId,
        destinataryDependencyId,
      );
      return Ok(undefined);
    } catch (error: any) {
      return Err({ message: extractHttpError(error) ?? 'Error al realizar el despacho externo' });
    }
  }
}
