import { User } from "./user.model";

export interface Session {
  user: User;
  token: string;
  expiresAt: number;
  issuedAt: number;
}
