import { Dashboard } from '../entities/dashboard';

export abstract class DashboardConfigRepository {
  abstract getForCurrentUser(): Promise<Dashboard>;
}
