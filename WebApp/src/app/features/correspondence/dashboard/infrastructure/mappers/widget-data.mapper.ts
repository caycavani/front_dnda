import { WidgetData } from '../../domain/entities/widget-data';
import { DashboardWidgetKind } from '../../domain/enums/dashboard-widget-kind.enum';
import { WidgetDataDto } from '../dto/widget-data.dto';

export class WidgetDataMapper {
  static toDomain(dto: WidgetDataDto): WidgetData {
    return new WidgetData(
      DashboardWidgetKind[dto.type as keyof typeof DashboardWidgetKind],
      dto.payload,
    );
  }
}
