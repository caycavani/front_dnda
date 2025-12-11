export type LoginResponse = string;

export interface Authority {
  authority: string;
}

export interface JwtPayload {
  unique_name: string;
  UserId: string;
  jti: string;
  authorities: Authority[];
  nbf: number;
  exp: number;
  iss: string;
  aud: string;
}

export interface User {
  id: string;
  username: string;
  authorities: string[];
}
