import { WidgetData } from '../entities/widget-data';
import { DashboardWidgetType } from '../enums/dashboard-widget-type.enum';

export abstract class DashboardWidgetRepository {
  abstract getData(type: DashboardWidgetType): Promise<WidgetData>;
}
