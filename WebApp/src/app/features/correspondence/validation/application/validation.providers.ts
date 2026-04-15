import { Provider } from '@angular/core';
import { ValidationRepository } from '../domain/repositories/validation.repository';
import { ValidationHttpRepository } from '../infrastructure/repositories/validation-http.repository';
import { UserSummaryRepository } from '../domain/repositories/user-summary.repository';
import { UserSummaryHttpRepository } from '../infrastructure/repositories/user-summary-http.repository';
import { AcceptCorrespondenceUseCase } from './use-cases/accept-correspondence.usecase';
import { GetValidationMailboxUseCase } from './use-cases/get-validation-mailbox.usecase';
import { GetUsersByDependencyUseCase } from './use-cases/get-users-by-dependency.usecase';
import { RejectCorrespondenceUseCase } from './use-cases/reject-correspondence.usecase';
import { ValidationFacade } from './facades/validation.facade';
import { ValidationViewModel } from './view-models/validation.viewmodel';

export const VALIDATION_PROVIDERS: Provider[] = [
  { provide: ValidationRepository, useClass: ValidationHttpRepository },
  { provide: UserSummaryRepository, useClass: UserSummaryHttpRepository },

  GetValidationMailboxUseCase,
  AcceptCorrespondenceUseCase,
  RejectCorrespondenceUseCase,
  GetUsersByDependencyUseCase,

  ValidationFacade,
  ValidationViewModel,
];
