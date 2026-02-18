import { WidgetData } from '../../domain/entities/widget-data';
import { DashboardWidgetType } from '../../domain/enums/dashboard-widget-type.enum';
import { WidgetDataDto } from '../dto/widget-data.dto';

export class WidgetDataMapper {
  static toDomain(dto: WidgetDataDto): WidgetData {
    return new WidgetData(
      DashboardWidgetType[dto.type as keyof typeof DashboardWidgetType],
      dto.payload,
    );
  }
}
