import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { DashboardWidgetRepository } from '../../domain/repositories/dashboard-widget.repository';
import { WidgetData } from '../../domain/entities/widget-data';

import { WidgetDataDto } from '../dto/widget-data.dto';
import { WidgetDataMapper } from '../mappers/widget-data.mapper';
import { DashboardWidgetType } from '../../domain/enums/dashboard-widget-type.enum';

@Injectable({ providedIn: 'root' })
export class DashboardWidgetHttpRepository implements DashboardWidgetRepository {
  private http = inject(HttpClient);

  async getData(type: DashboardWidgetType): Promise<WidgetData> {
    const dto = await firstValueFrom(
      this.http.get<WidgetDataDto>(`/api/dashboard/widgets/${type}`),
    );

    return WidgetDataMapper.toDomain(dto);
  }
}
