import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { UserSummary } from '../../domain/entities/user-summary';
import { AcceptCorrespondenceUseCase } from '../use-cases/accept-correspondence.usecase';
import { GetValidationMailboxUseCase } from '../use-cases/get-validation-mailbox.usecase';
import { GetUsersByDependencyUseCase } from '../use-cases/get-users-by-dependency.usecase';
import { RejectCorrespondenceUseCase } from '../use-cases/reject-correspondence.usecase';

@Injectable()
export class ValidationFacade {
  private readonly getMailboxUseCase = inject(GetValidationMailboxUseCase);
  private readonly acceptUseCase = inject(AcceptCorrespondenceUseCase);
  private readonly rejectUseCase = inject(RejectCorrespondenceUseCase);
  private readonly getUsersByDependencyUseCase = inject(GetUsersByDependencyUseCase);

  getAll(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    return this.getMailboxUseCase.execute(page, size);
  }

  accept(id: number, userId: number, description: string): Promise<Result<void, AppError>> {
    return this.acceptUseCase.execute(id, userId, description);
  }

  reject(id: number, reason: string): Promise<Result<void, AppError>> {
    return this.rejectUseCase.execute(id, reason);
  }

  getUsersByDependency(dependencyId: number): Promise<Result<UserSummary[], AppError>> {
    return this.getUsersByDependencyUseCase.execute(dependencyId);
  }
}
