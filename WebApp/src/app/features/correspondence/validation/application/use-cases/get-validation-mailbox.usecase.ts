import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Err, Ok, Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { ValidationRepository } from '../../domain/repositories/validation.repository';

@Injectable()
export class GetValidationMailboxUseCase {
  private readonly repository = inject(ValidationRepository);

  async execute(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    try {
      const data = await this.repository.getAll(page, size);
      return Ok(data);
    } catch (error: any) {
      return Err({ message: error?.message ?? 'Error al cargar la bandeja de validación' });
    }
  }
}
