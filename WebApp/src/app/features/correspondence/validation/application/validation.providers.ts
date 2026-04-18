import { Provider } from '@angular/core';
import { ValidationRepository } from '../domain/repositories/validation.repository';
import { ValidationHttpRepository } from '../infrastructure/repositories/validation-http.repository';
import { DependencyRepository } from 'app/features/correspondence/_shared/domain/repositories/dependency.repository';
import { DependencyHttpRepository } from 'app/features/correspondence/_shared/infrastructure/repositories/dependency-http.repository';
import { OfficialRepository } from 'app/features/correspondence/_shared/domain/repositories/official.repository';
import { OfficialHttpRepository } from 'app/features/correspondence/_shared/infrastructure/repositories/official-http.repository';
import { AcceptCorrespondenceUseCase } from './use-cases/accept-correspondence.usecase';
import { GetValidationMailboxUseCase } from './use-cases/get-validation-mailbox.usecase';
import { RejectCorrespondenceUseCase } from './use-cases/reject-correspondence.usecase';
import { ExternalDispatchUseCase } from './use-cases/external-dispatch.usecase';
import { GetOfficialsUseCase } from 'app/features/correspondence/_shared/application/use-cases/get-officials.usecase';
import { GetDependenciesUseCase } from 'app/features/correspondence/_shared/application/use-cases/get-dependencies.usecase';
import { ValidationFacade } from './facades/validation.facade';
import { ValidationViewModel } from './view-models/validation.viewmodel';

export const VALIDATION_PROVIDERS: Provider[] = [
  { provide: ValidationRepository,  useClass: ValidationHttpRepository },
  { provide: DependencyRepository,  useClass: DependencyHttpRepository },
  { provide: OfficialRepository,    useClass: OfficialHttpRepository },

  GetValidationMailboxUseCase,
  AcceptCorrespondenceUseCase,
  RejectCorrespondenceUseCase,
  ExternalDispatchUseCase,
  GetOfficialsUseCase,
  GetDependenciesUseCase,

  ValidationFacade,
  ValidationViewModel,
];
