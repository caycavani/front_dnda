import { Injectable, inject, signal } from '@angular/core';
import { DashboardFacade } from '../facades/dashboard.facade';
import { DashboardReport } from '../../domain/entities/dashboard-report';

@Injectable()
export class DashboardViewModel {
  private readonly facade = inject(DashboardFacade);

  loading = signal(false);

  report = signal<DashboardReport | null>(null);

  async load(): Promise<void> {
    this.loading.set(true);

    const data = await this.facade.getDashboardReportData();

    this.report.set(data);

    this.loading.set(false);
  }
}
