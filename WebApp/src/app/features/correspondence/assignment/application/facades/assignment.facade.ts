import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';
import { TransferAreaUseCase } from '../use-cases/transfer-area.usecase';
import { GetAssignmentMailboxUseCase } from '../use-cases/get-assignment-mailbox.usecase';
import { GetOfficialsUseCase } from '../use-cases/get-officials.usecase';

@Injectable()
export class AssignmentFacade {
  private readonly getMailboxUseCase = inject(GetAssignmentMailboxUseCase);
  private readonly getOfficialsUseCase = inject(GetOfficialsUseCase);
  private readonly transferUseCase = inject(TransferAreaUseCase);

  getAll(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    return this.getMailboxUseCase.execute(page, size);
  }

  getOfficials(dependencyId: number): Promise<Result<Official[], AppError>> {
    return this.getOfficialsUseCase.execute(dependencyId);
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
}
