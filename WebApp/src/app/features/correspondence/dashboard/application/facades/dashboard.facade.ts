import { Injectable, inject, signal } from '@angular/core';
import { GetDashboardConfigUseCase } from '../use-cases/get-dashboard-config.usecase';
import { GetWidgetDataUseCase } from '../use-cases/get-widget-data.usecase';
import { DashboardWidget } from '../../domain/entities/dashboard-widget';
import { DashboardWidgetType } from '../../domain/enums/dashboard-widget-type.enum';

@Injectable()
export class DashboardFacade {
  private getConfig = inject(GetDashboardConfigUseCase);
  private getWidgetData = inject(GetWidgetDataUseCase);

  widgets = signal<DashboardWidget[]>([]);
  widgetData = signal<Record<string, unknown>>({});
  loading = signal(false);

  async load(): Promise<void> {
    this.loading.set(true);

    const dashboard = await this.getConfig.execute();
    const ordered = dashboard.getOrderedWidgets();

    this.widgets.set(ordered);

    for (const widget of ordered) {
      await this.loadWidget(widget.type);
    }

    this.loading.set(false);
  }

  async loadWidget(type: DashboardWidgetType): Promise<void> {
    const data = await this.getWidgetData.execute(type);

    this.widgetData.update((current) => ({
      ...current,
      [type]: data.payload,
    }));
  }
}
