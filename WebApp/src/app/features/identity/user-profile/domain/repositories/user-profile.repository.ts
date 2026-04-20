import { UserProfile } from '../entities/user-profile.entity';

export abstract class UserProfileRepository {
  abstract getMyInfo(): Promise<UserProfile>;
}
