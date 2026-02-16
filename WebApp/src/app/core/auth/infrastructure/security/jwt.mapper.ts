import { JwtPayload } from './jwt-payload.model';
import { User } from '../../domain/models/user.model';
import { Session } from '../../domain/models/session.model';

export function mapJwtToSession(token: string, payload: JwtPayload): Session {
  const user: User = {
    id: payload.UserId,
    username: payload.unique_name,
    authorities: payload.authorities.map((a) => a.authority),
  };

  return {
    user,
    token,
    expiresAt: payload.exp,
    issuedAt: payload.nbf,
  };
}
