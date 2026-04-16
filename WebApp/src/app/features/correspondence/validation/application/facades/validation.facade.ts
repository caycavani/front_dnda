import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { AcceptCorrespondenceUseCase } from '../use-cases/accept-correspondence.usecase';
import { GetValidationMailboxUseCase } from '../use-cases/get-validation-mailbox.usecase';
import { RejectCorrespondenceUseCase } from '../use-cases/reject-correspondence.usecase';

@Injectable()
export class ValidationFacade {
  private readonly getMailboxUseCase = inject(GetValidationMailboxUseCase);
  private readonly acceptUseCase = inject(AcceptCorrespondenceUseCase);
  private readonly rejectUseCase = inject(RejectCorrespondenceUseCase);

  getAll(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    return this.getMailboxUseCase.execute(page, size);
  }

  accept(id: number): Promise<Result<void, AppError>> {
    return this.acceptUseCase.execute(id);
  }

  reject(id: number, reason: string): Promise<Result<void, AppError>> {
    return this.rejectUseCase.execute(id, reason);
  }
}
