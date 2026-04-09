import { Provider } from '@angular/core';
import { MyMailboxRepository } from '../domain/repositories/my-mailbox.repository';
import { MyMailboxHttpRepository } from '../infrastructure/repositories/my-mailbox-http.repository';
import { GetMyMailboxUseCase } from './use-cases/get-my-mailbox.usecase';
import { GiveOutputUseCase } from './use-cases/give-output.usecase';
import { TransferCorrespondenceUseCase } from './use-cases/transfer-correspondence.usecase';
import { MyMailboxFacade } from './facades/my-mailbox.facade';
import { MyMailboxViewModel } from './view-models/my-mailbox.viewmodel';

export const MY_MAILBOX_PROVIDERS: Provider[] = [
  { provide: MyMailboxRepository, useClass: MyMailboxHttpRepository },

  GetMyMailboxUseCase,
  GiveOutputUseCase,
  TransferCorrespondenceUseCase,

  MyMailboxFacade,
  MyMailboxViewModel,
];
