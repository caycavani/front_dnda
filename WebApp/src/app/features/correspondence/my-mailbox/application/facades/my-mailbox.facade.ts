import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';
import { DependencyRef } from 'app/features/correspondence/_shared/domain/references/dependency-ref';
import { GetMyMailboxUseCase } from '../use-cases/get-my-mailbox.usecase';
import { GiveOutputUseCase } from '../use-cases/give-output.usecase';
import { TransferAreaUseCase } from '../use-cases/transfer-area.usecase';
import { GetOfficialsUseCase } from 'app/features/correspondence/_shared/application/use-cases/get-officials.usecase';
import { GetDependenciesUseCase } from 'app/features/correspondence/_shared/application/use-cases/get-dependencies.usecase';

@Injectable()
export class MyMailboxFacade {
  private readonly getMailboxUseCase = inject(GetMyMailboxUseCase);
  private readonly giveOutputUseCase = inject(GiveOutputUseCase);
  private readonly transferUseCase = inject(TransferAreaUseCase);
  private readonly getOfficialsUseCase = inject(GetOfficialsUseCase);
  private readonly getDependenciesUseCase = inject(GetDependenciesUseCase);

  getAll(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    return this.getMailboxUseCase.execute(page, size);
  }

  giveOutput(correspondenceIds: number[], observations: string): Promise<Result<void, AppError>> {
    return this.giveOutputUseCase.execute(correspondenceIds, observations);
  }

  transfer(
    correspondenceIds: number[],
    toUserId: number,
    comments: string,
    fromDependencyId: number,
    toDependencyId: number,
  ): Promise<Result<void, AppError>> {
    return this.transferUseCase.execute(correspondenceIds, toUserId, comments, fromDependencyId, toDependencyId);
  }

  getOfficials(dependencyId: number): Promise<Result<Official[], AppError>> {
    return this.getOfficialsUseCase.execute(dependencyId);
  }

  getDependencies(): Promise<Result<DependencyRef[], AppError>> {
    return this.getDependenciesUseCase.execute();
  }
}
