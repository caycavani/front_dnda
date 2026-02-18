export abstract class PasswordResetConfirmRepository {
  abstract reset(token: string, newPassword: string, confirmPassword: string): Promise<void>;
}
