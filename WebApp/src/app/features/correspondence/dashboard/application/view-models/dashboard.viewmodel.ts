import { Injectable, inject } from '@angular/core';
import { DashboardFacade } from '../facades/dashboard.facade';

@Injectable()
export class DashboardViewModel {
  private vm = inject(DashboardFacade);

  widgets = this.vm.widgets;
  widgetData = this.vm.widgetData;
  loading = this.vm.loading;

  load(): Promise<void> {
    return this.vm.load();
  }
}
