import { Provider } from '@angular/core';

import { UserProfileRepository } from '../domain/repositories/user-profile.repository';
import { UserProfileHttpRepository } from '../infrastructure/repositories/user-profile-http.repository';
import { UserProfileFacade } from './facades/user-profile.facade';
import { GetUserProfileUseCase } from './use-cases/get-user-profile.usecase';
import { LayoutUserViewModel } from './view-models/layout-user.viewmodel';

export const USER_PROFILE_PROVIDERS: Provider[] = [
  { provide: UserProfileRepository, useClass: UserProfileHttpRepository },
  GetUserProfileUseCase,
  UserProfileFacade,
  LayoutUserViewModel,
];
