import { Injectable, inject } from '@angular/core';

import { UserProfile } from '../../domain/entities/user-profile.entity';
import { UserProfileRepository } from '../../domain/repositories/user-profile.repository';

@Injectable()
export class GetUserProfileUseCase {
  private readonly repository = inject(UserProfileRepository);

  async execute(): Promise<UserProfile> {
    return this.repository.getMyInfo();
  }
}
