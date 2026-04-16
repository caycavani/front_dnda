import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';
import { AssignToOfficialUseCase } from '../use-cases/assign-to-official.usecase';
import { GetAssignmentMailboxUseCase } from '../use-cases/get-assignment-mailbox.usecase';
import { GetOfficialsUseCase } from '../use-cases/get-officials.usecase';

@Injectable()
export class AssignmentFacade {
  private readonly getMailboxUseCase = inject(GetAssignmentMailboxUseCase);
  private readonly getOfficialsUseCase = inject(GetOfficialsUseCase);
  private readonly assignUseCase = inject(AssignToOfficialUseCase);

  getAll(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    return this.getMailboxUseCase.execute(page, size);
  }

  getOfficials(dependencyId: number): Promise<Result<Official[], AppError>> {
    return this.getOfficialsUseCase.execute(dependencyId);
  }

  assign(correspondenceIds: number[], officialId: number, observation: string): Promise<Result<void, AppError>> {
    return this.assignUseCase.execute(correspondenceIds, officialId, observation);
  }
}
