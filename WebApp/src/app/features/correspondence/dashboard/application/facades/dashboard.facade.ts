import { inject, Injectable } from '@angular/core';
import { GetDashboardReportUseCase } from '../use-cases/get-dashboard-report.usecase';
import { DashboardReport } from '../../domain/entities/dashboard-report';

@Injectable({ providedIn: 'root' })
export class DashboardFacade {
  private readonly getDashboardReport = inject(GetDashboardReportUseCase);

  getDashboardReportData(): Promise<DashboardReport> {
    return this.getDashboardReport.execute();
  }
}
