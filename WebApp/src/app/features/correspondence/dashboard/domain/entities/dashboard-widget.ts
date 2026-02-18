import { DashboardWidgetType } from '../enums/dashboard-widget-type.enum';

export class DashboardWidget {
  constructor(
    public readonly id: string,
    public readonly type: DashboardWidgetType,
    public readonly order: number,
  ) {}
}
