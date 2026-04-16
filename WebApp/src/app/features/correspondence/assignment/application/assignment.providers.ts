import { Provider } from '@angular/core';
import { AssignmentRepository } from '../domain/repositories/assignment.repository';
import { OfficialRepository } from 'app/features/correspondence/_shared/domain/repositories/official.repository';
import { OfficialHttpRepository } from 'app/features/correspondence/_shared/infrastructure/repositories/official-http.repository';
import { AssignmentHttpRepository } from '../infrastructure/repositories/assignment-http.repository';
import { AssignToOfficialUseCase } from './use-cases/assign-to-official.usecase';
import { GetAssignmentMailboxUseCase } from './use-cases/get-assignment-mailbox.usecase';
import { GetOfficialsUseCase } from './use-cases/get-officials.usecase';
import { AssignmentFacade } from './facades/assignment.facade';
import { AssignmentViewModel } from './view-models/assignment.viewmodel';

export const ASSIGNMENT_PROVIDERS: Provider[] = [
  { provide: AssignmentRepository, useClass: AssignmentHttpRepository },
  { provide: OfficialRepository, useClass: OfficialHttpRepository },

  GetAssignmentMailboxUseCase,
  GetOfficialsUseCase,
  AssignToOfficialUseCase,

  AssignmentFacade,
  AssignmentViewModel,
];
