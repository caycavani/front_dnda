import { Permission } from '../../domain/authorization/permission.model';
import { User } from '../../domain/models/user.model';
import { decodeJwtPayload } from './jwt-payload.decoder';
import { mapAuthoritiesToPermissions } from './jwt-permission.mapper';

export interface SessionData {
  user: User;
  permissions: Permission[];
}

export function mapTokenToSession(token: string): SessionData {
  const payload = decodeJwtPayload(token);

  const user: User = {
    id: payload.UserId,
    username: payload.unique_name,
  };

  const authorities = payload.authorities.map((a) => a.authority);
  const permissions = mapAuthoritiesToPermissions(authorities);

  return { user, permissions };
}
