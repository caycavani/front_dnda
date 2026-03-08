export abstract class AuthRepository {
  abstract login(username: string, password: string): Promise<string>;
  abstract getMyPermissions(): Promise<string[]>;
}
