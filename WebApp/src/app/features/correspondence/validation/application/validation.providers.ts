import { Provider } from '@angular/core';
import { ValidationRepository } from '../domain/repositories/validation.repository';
import { ValidationHttpRepository } from '../infrastructure/repositories/validation-http.repository';
import { AcceptCorrespondenceUseCase } from './use-cases/accept-correspondence.usecase';
import { GetValidationMailboxUseCase } from './use-cases/get-validation-mailbox.usecase';
import { GetUsersByDependencyUseCase } from './use-cases/get-users-by-dependency.usecase';
import { RejectCorrespondenceUseCase } from './use-cases/reject-correspondence.usecase';
import { ValidationFacade } from './facades/validation.facade';
import { ValidationViewModel } from './view-models/validation.viewmodel';

export const VALIDATION_PROVIDERS: Provider[] = [
  { provide: ValidationRepository, useClass: ValidationHttpRepository },

  GetValidationMailboxUseCase,
  AcceptCorrespondenceUseCase,
  RejectCorrespondenceUseCase,
  GetUsersByDependencyUseCase,

  ValidationFacade,
  ValidationViewModel,
];
