import { UserStatus } from '../../domain/enums/user-status';

export class UserStatusMapper {
  static fromDto(status: string): UserStatus {
    switch (status) {
      case 'Active':
        return UserStatus.Active;
      case 'Inactive':
        return UserStatus.Inactive;
      case 'Blocked':
        return UserStatus.Blocked;
      default:
        throw new Error(`Unknown user status: ${status}`);
    }
  }

  static toDto(status: UserStatus): string {
    return status;
  }
}
