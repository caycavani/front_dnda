import { inject, Injectable } from '@angular/core';
import { DashboardRepository } from '../../domain/repositories/dashboard.repository';
import { DashboardReport } from '../../domain/entities/dashboard-report';

@Injectable({ providedIn: 'root' })
export class GetDashboardReportUseCase {
  private readonly repository = inject(DashboardRepository);

  execute(): Promise<DashboardReport> {
    return this.repository.getReport();
  }
}
