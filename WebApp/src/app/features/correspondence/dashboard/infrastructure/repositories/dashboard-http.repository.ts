import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../../../../../environments/environment';

import { DashboardRepository } from '../../domain/repositories/dashboard.repository';
import { DashboardReport } from '../../domain/entities/dashboard-report';
import { DashboardReportDto } from '../dto/dashboard-report.dto';
import { DashboardMapper } from '../mappers/dashboard.mapper';

@Injectable()
export class DashboardHttpRepository implements DashboardRepository {
  private readonly http = inject(HttpClient);

  private readonly mainUrl = `${environment.api.correspondenceManager}`;
  private readonly correspondenceUrl = `${this.mainUrl}/correspondence`;

  async getReport(): Promise<DashboardReport> {
    const dto = await firstValueFrom(
      this.http.get<DashboardReportDto>(`${this.correspondenceUrl}/report`),
    );

    return DashboardMapper.fromDto(dto);
  }
}
