import { inject, Injectable } from '@angular/core';
import { Dashboard } from '../../domain/entities/dashboard';
import { DashboardConfigRepository } from '../../domain/repositories/dashboard-config.repository';

@Injectable({ providedIn: 'root' })
export class GetDashboardConfigUseCase {
  private readonly repository = inject(DashboardConfigRepository);

  execute(): Promise<Dashboard> {
    return this.repository.getForCurrentUser();
  }
}
