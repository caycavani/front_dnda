import { DashboardWidgetKind } from '../enums/dashboard-widget-kind.enum';

export class WidgetData<T = unknown> {
  constructor(
    public readonly type: DashboardWidgetKind,
    public readonly payload: T,
  ) {}
}
