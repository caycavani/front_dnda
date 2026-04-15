import { UserStatus } from '../../domain/enums/user-status';

export interface UpsertUserCommand {
  fullName?: string;
  lastName?: string;
  secondLastName?: string;
  username?: string;
  password?: string;
  email: string;
  countryId?: number | null;
  dependencyId?: number | null;
  positionId?: number | null;
  status?: UserStatus | null;
  expirationDate?: Date | null;
}
