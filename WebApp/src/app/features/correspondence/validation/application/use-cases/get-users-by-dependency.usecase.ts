import { Injectable, inject } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { UserSummary } from '../../domain/entities/user-summary';
import { ValidationRepository } from '../../domain/repositories/validation.repository';

@Injectable()
export class GetUsersByDependencyUseCase {
  private readonly repository = inject(ValidationRepository);

  async execute(dependencyId: number): Promise<Result<UserSummary[], AppError>> {
    try {
      const users = await this.repository.getUsersByDependency(dependencyId);
      return Ok(users);
    } catch (error: any) {
      return Err({ message: extractHttpError(error) ?? 'Error al cargar los funcionarios' });
    }
  }
}
