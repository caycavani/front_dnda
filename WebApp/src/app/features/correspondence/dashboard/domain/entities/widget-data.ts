import { DashboardWidgetType } from '../enums/dashboard-widget-type.enum';

export class WidgetData<T = unknown> {
  constructor(
    public readonly type: DashboardWidgetType,
    public readonly payload: T,
  ) {}
}
