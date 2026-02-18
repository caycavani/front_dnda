import { DashboardWidget } from './dashboard-widget';

export class Dashboard {
  constructor(public readonly widgets: DashboardWidget[]) {}

  getOrderedWidgets(): DashboardWidget[] {
    return [...this.widgets].sort((a, b) => a.order - b.order);
  }
}
