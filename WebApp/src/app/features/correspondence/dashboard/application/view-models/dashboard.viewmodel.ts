import { Injectable, inject } from '@angular/core';
import { DashboardFacade } from '../facades/dashboard.facade';

@Injectable({ providedIn: 'root' })
export class DashboardViewModel {
  private readonly facade = inject(DashboardFacade);

  loading = this.facade.loading;
  dashboard = this.facade.dashboard;
  widgetData = this.facade.widgetData;

  async load(): Promise<void> {
    await this.facade.load();
  }
}
