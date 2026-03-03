import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { DashboardViewModel } from '../../application/view-models/dashboard.viewmodel';
import { Router } from '@angular/router';
import { DashboardWidgetType } from '../../domain/enums/dashboard-widget-type.enum';
import { WidgetData } from '../../domain/entities/widget-data';
import { DashboardStatPayload } from '../../domain/value-objects/dashboard-stat.payload';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage implements OnInit {
  private readonly vm = inject(DashboardViewModel);
  private readonly router = inject(Router);

  dashboard = this.vm.dashboard;
  widgetData = signal<Record<string, WidgetData<DashboardStatPayload>>>({});
  loading = this.vm.loading;
  dashboardWidgetType = DashboardWidgetType;

  async ngOnInit(): Promise<void> {
    await this.vm.load();
  }

  onRadicateFilter(status: string): void {
    this.router.navigate(['/DNDA/Correspondence/entries', status]);
  }
}
