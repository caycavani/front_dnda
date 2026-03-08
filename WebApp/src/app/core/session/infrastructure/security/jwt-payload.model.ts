export interface Authority {
  authority: string;
}

export interface JwtPayload {
  sub: string;
  unique_name: string;
  jti: string;
  nbf: number;
  exp: number;
  iss: string;
  aud: string;
}
