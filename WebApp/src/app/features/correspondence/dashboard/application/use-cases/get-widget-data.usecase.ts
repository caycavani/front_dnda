import { inject, Injectable } from '@angular/core';
import { WidgetData } from '../../domain/entities/widget-data';
import { DashboardWidgetRepository } from '../../domain/repositories/dashboard-widget.repository';
import { DashboardWidgetType } from '../../domain/enums/dashboard-widget-type.enum';

@Injectable({ providedIn: 'root' })
export class GetWidgetDataUseCase {
  private readonly repository = inject(DashboardWidgetRepository);

  execute(type: DashboardWidgetType): Promise<WidgetData> {
    return this.repository.getData(type);
  }
}
