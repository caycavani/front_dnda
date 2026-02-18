import { DashboardWidgetType } from '../enums/dashboard-widget-type.enum';
import { WidgetData } from '../entities/widget-data';

export abstract class DashboardWidgetRepository {
  abstract getData(type: DashboardWidgetType): Promise<WidgetData>;
}
