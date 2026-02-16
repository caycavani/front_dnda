import { JwtPayload } from './jwt-payload.model';

export function decodeJwtPayload(token: string): JwtPayload {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split('')
      .map((c) => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
      .join(''),
  );

  return JSON.parse(jsonPayload);
}

export function isTokenExpired(token: string): boolean {
  try {
    const payload = decodeJwtPayload(token);
    return Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
}
