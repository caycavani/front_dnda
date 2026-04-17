import { Injectable, inject } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { AppError } from 'app/shared/domain/app-error';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { DependencyRef } from 'app/features/correspondence/_shared/domain/references/dependency-ref';
import { DependencyRepository } from 'app/features/correspondence/_shared/domain/repositories/dependency.repository';

@Injectable()
export class GetDependenciesUseCase {
  private readonly repository = inject(DependencyRepository);

  async execute(): Promise<Result<DependencyRef[], AppError>> {
    try {
      return Ok(await this.repository.getAll());
    } catch (error: any) {
      return Err({ message: extractHttpError(error) ?? 'Error al cargar las dependencias' });
    }
  }
}
