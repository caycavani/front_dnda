import { DashboardReport } from '../entities/dashboard-report';

export abstract class DashboardRepository {
  abstract getReport(): Promise<DashboardReport>;
}
