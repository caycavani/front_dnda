import { Dashboard } from '../../domain/entities/dashboard';
import { DashboardWidget } from '../../domain/entities/dashboard-widget';
import { DashboardWidgetType } from '../../domain/enums/dashboard-widget-type.enum';
import { DashboardConfigDto } from '../dto/dashboard-config.dto';

export class DashboardConfigMapper {
  static toDomain(dto: DashboardConfigDto): Dashboard {
    const widgets = dto.widgets.map(
      (w) =>
        new DashboardWidget(
          w.id,
          DashboardWidgetType[w.type as keyof typeof DashboardWidgetType],
          w.order,
        ),
    );

    return new Dashboard(widgets);
  }
}
