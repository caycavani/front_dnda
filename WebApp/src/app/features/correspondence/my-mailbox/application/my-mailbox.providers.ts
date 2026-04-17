import { Provider } from '@angular/core';
import { MyMailboxRepository } from '../domain/repositories/my-mailbox.repository';
import { DependencyRepository } from 'app/features/correspondence/_shared/domain/repositories/dependency.repository';
import { MyMailboxHttpRepository } from '../infrastructure/repositories/my-mailbox-http.repository';
import { DependencyHttpRepository } from 'app/features/correspondence/_shared/infrastructure/repositories/dependency-http.repository';
import { OfficialRepository } from 'app/features/correspondence/_shared/domain/repositories/official.repository';
import { OfficialHttpRepository } from 'app/features/correspondence/_shared/infrastructure/repositories/official-http.repository';
import { GetMyMailboxUseCase } from './use-cases/get-my-mailbox.usecase';
import { GiveOutputUseCase } from './use-cases/give-output.usecase';
import { TransferAreaUseCase } from './use-cases/transfer-area.usecase';
import { GetOfficialsUseCase } from 'app/features/correspondence/_shared/application/use-cases/get-officials.usecase';
import { GetDependenciesUseCase } from 'app/features/correspondence/_shared/application/use-cases/get-dependencies.usecase';
import { MyMailboxFacade } from './facades/my-mailbox.facade';
import { MyMailboxViewModel } from './view-models/my-mailbox.viewmodel';

export const MY_MAILBOX_PROVIDERS: Provider[] = [
  { provide: MyMailboxRepository,  useClass: MyMailboxHttpRepository },
  { provide: DependencyRepository, useClass: DependencyHttpRepository },
  { provide: OfficialRepository,   useClass: OfficialHttpRepository },

  GetMyMailboxUseCase,
  GiveOutputUseCase,
  TransferAreaUseCase,
  GetOfficialsUseCase,
  GetDependenciesUseCase,

  MyMailboxFacade,
  MyMailboxViewModel,
];
