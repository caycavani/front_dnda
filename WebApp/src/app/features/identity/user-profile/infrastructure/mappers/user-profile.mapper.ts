import { UserProfile } from '../../domain/entities/user-profile.entity';
import { UserProfileDto } from '../dto/user-profile.dto';

export class UserProfileMapper {
  static fromDto(dto: UserProfileDto): UserProfile {
    return new UserProfile(
      dto.Id,
      dto.Username,
      dto.FullName,
      dto.LastName,
      dto.SecondLastName ?? null,
      dto.Position?.Name ?? null,
    );
  }
}
