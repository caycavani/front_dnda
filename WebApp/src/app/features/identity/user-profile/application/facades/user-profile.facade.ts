import { Injectable, inject } from '@angular/core';

import { UserProfile } from '../../domain/entities/user-profile.entity';
import { GetUserProfileUseCase } from '../use-cases/get-user-profile.usecase';

@Injectable()
export class UserProfileFacade {
  private readonly getUserProfile = inject(GetUserProfileUseCase);

  async getProfile(): Promise<UserProfile> {
    return this.getUserProfile.execute();
  }
}
