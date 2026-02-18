import { inject, Injectable } from '@angular/core';
import { WidgetData } from '../../domain/entities/widget-data';
import { DashboardWidgetType } from '../../domain/enums/dashboard-widget-type.enum';
import { DashboardWidgetRepository } from '../../domain/repositories/dashboard-widget.repository';

@Injectable()
export class GetWidgetDataUseCase {
  private repository = inject(DashboardWidgetRepository);

  execute(type: DashboardWidgetType): Promise<WidgetData> {
    return this.repository.getData(type);
  }
}
