import { UserSummary } from '../../domain/entities/user-summary';
import { UserSummaryDto } from '../dto/user-summary.dto';

export class UserSummaryMapper {
  static toDomain(dto: UserSummaryDto): UserSummary {
    return new UserSummary(
      dto.UserId,
      dto.FullName,
      dto.UserName,
      dto.Email,
    );
  }
}
