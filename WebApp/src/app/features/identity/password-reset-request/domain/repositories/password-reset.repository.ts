export abstract class PasswordResetRepository {
  abstract request(email: string): Promise<void>;
}
