import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';
import { DependencyRef } from 'app/features/correspondence/_shared/domain/references/dependency-ref';
import { AcceptCorrespondenceUseCase } from '../use-cases/accept-correspondence.usecase';
import { GetValidationMailboxUseCase } from '../use-cases/get-validation-mailbox.usecase';
import { RejectCorrespondenceUseCase } from '../use-cases/reject-correspondence.usecase';
import { ExternalDispatchUseCase } from '../use-cases/external-dispatch.usecase';
import { GetOfficialsUseCase } from 'app/features/correspondence/_shared/application/use-cases/get-officials.usecase';
import { GetDependenciesUseCase } from 'app/features/correspondence/_shared/application/use-cases/get-dependencies.usecase';

@Injectable()
export class ValidationFacade {
  private readonly getMailboxUseCase    = inject(GetValidationMailboxUseCase);
  private readonly acceptUseCase        = inject(AcceptCorrespondenceUseCase);
  private readonly rejectUseCase        = inject(RejectCorrespondenceUseCase);
  private readonly externalDispatchUseCase = inject(ExternalDispatchUseCase);
  private readonly getOfficialsUseCase  = inject(GetOfficialsUseCase);
  private readonly getDependenciesUseCase = inject(GetDependenciesUseCase);

  getAll(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    return this.getMailboxUseCase.execute(page, size);
  }

  accept(id: number): Promise<Result<void, AppError>> {
    return this.acceptUseCase.execute(id);
  }

  reject(id: number, reason: string): Promise<Result<void, AppError>> {
    return this.rejectUseCase.execute(id, reason);
  }

  externalDispatch(
    correspondenceId: number,
    destinataryUserId: number,
    comments: string,
    origenDependencyId: number,
    destinataryDependencyId: number,
  ): Promise<Result<void, AppError>> {
    return this.externalDispatchUseCase.execute(
      correspondenceId, destinataryUserId, comments, origenDependencyId, destinataryDependencyId,
    );
  }

  getOfficials(dependencyId: number): Promise<Result<Official[], AppError>> {
    return this.getOfficialsUseCase.execute(dependencyId);
  }

  getDependencies(): Promise<Result<DependencyRef[], AppError>> {
    return this.getDependenciesUseCase.execute();
  }
}
