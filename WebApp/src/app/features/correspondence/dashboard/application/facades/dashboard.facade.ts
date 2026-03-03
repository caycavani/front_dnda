import { Injectable, inject, signal } from '@angular/core';
import { GetDashboardConfigUseCase } from '../use-cases/get-dashboard-config.usecase';
import { GetWidgetDataUseCase } from '../use-cases/get-widget-data.usecase';
import { Dashboard } from '../../domain/entities/dashboard';
import { WidgetData } from '../../domain/entities/widget-data';

@Injectable({ providedIn: 'root' })
export class DashboardFacade {
  private readonly getConfigUseCase = inject(GetDashboardConfigUseCase);
  private readonly getWidgetDataUseCase = inject(GetWidgetDataUseCase);

  loading = signal(false);
  dashboard = signal<Dashboard | null>(null);
  widgetData = signal<Record<string, WidgetData>>({});

  async load(): Promise<void> {
    this.loading.set(true);

    try {
      const config = await this.getConfigUseCase.execute();
      this.dashboard.set(config);

      const ordered = config.getOrderedWidgets();

      for (const widget of ordered) {
        const data = await this.getWidgetDataUseCase.execute(widget.type);

        this.widgetData.update((current) => ({
          ...current,
          [widget.id]: data,
        }));
      }
    } finally {
      this.loading.set(false);
    }
  }
}
