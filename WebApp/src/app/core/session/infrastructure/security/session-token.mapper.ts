import { User } from '../../domain/models/user.model';
import { decodeJwtPayload } from './jwt-payload.decoder';

export interface SessionData {
  user: User;
}

export function mapTokenToSession(token: string): SessionData {
  const payload = decodeJwtPayload(token);
  return {
    user: {
      id: payload.sub,
      username: payload.unique_name,
    },
  };
}
