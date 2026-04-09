import { Injectable, inject } from '@angular/core';
import { AppError } from 'app/shared/domain/app-error';
import { Page } from 'app/shared/domain/page';
import { Result } from 'app/shared/domain/result';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { GetMyMailboxUseCase } from '../use-cases/get-my-mailbox.usecase';
import { GiveOutputUseCase } from '../use-cases/give-output.usecase';
import { TransferCorrespondenceUseCase } from '../use-cases/transfer-correspondence.usecase';

@Injectable()
export class MyMailboxFacade {
  private readonly getMailboxUseCase = inject(GetMyMailboxUseCase);
  private readonly giveOutputUseCase = inject(GiveOutputUseCase);
  private readonly transferUseCase = inject(TransferCorrespondenceUseCase);

  getAll(page?: number, size?: number): Promise<Result<Page<Correspondence>, AppError>> {
    return this.getMailboxUseCase.execute(page, size);
  }

  giveOutput(correspondenceIds: number[], observations: string): Promise<Result<void, AppError>> {
    return this.giveOutputUseCase.execute(correspondenceIds, observations);
  }

  transfer(correspondenceId: number): Promise<Result<void, AppError>> {
    return this.transferUseCase.execute(correspondenceId);
  }
}
