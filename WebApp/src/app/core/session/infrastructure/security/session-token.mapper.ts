import { Permission } from '../../domain/authorization/permission.model';
import { User } from '../../domain/models/user.model';
import { decodeJwtPayload } from './jwt-payload.decoder';
import { mapAuthoritiesToPermissions } from './jwt-permission.mapper';

export interface SessionData {
  user: User;
}

export function mapTokenToSession(token: string): SessionData {
  const payload = decodeJwtPayload(token);
  return {
    user: {
      id: payload.sub,
      username: payload.unique_name,
    }
  };
}