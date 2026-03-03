import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { DashboardConfigRepository } from '../../domain/repositories/dashboard-config.repository';
import { Dashboard } from '../../domain/entities/dashboard';
import { DashboardConfigDto } from '../dto/dashboard-config.dto';
import { DashboardConfigMapper } from '../mappers/dashboard-config.mapper';

@Injectable({ providedIn: 'root' })
export class DashboardConfigHttpRepository implements DashboardConfigRepository {
  private readonly http = inject(HttpClient);

  async getForCurrentUser(): Promise<Dashboard> {
    const dto = await firstValueFrom(this.http.get<DashboardConfigDto>('/api/dashboard'));

    return DashboardConfigMapper.toDomain(dto);
  }
}
