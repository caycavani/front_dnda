import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { DashboardService } from './services/dashboard.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
  // changeDetection: ChangeDetectionStrategy.OnPush, // quitar esto
})
export class Dashboard implements OnInit {
  TotalActives: string = '';
  TotalActivesPercentage: string = '';
  TotalExpirated: string = '';
  TotalExpiratedPercentage: string = '';
  TotalFinished: string = '';
  TotalFinishedPercentage: string = '';
  Total: string = '';

  private cd = inject(ChangeDetectorRef);
  private router = inject(Router);
  private dashboardService = inject(DashboardService);

  ngOnInit() {
    this.ListDashBoardReport();
  }

  onRadicateFilter(status: string) {
    this.router.navigate(['/DNDA/Correspondence/entries', status]);
  }

  ListDashBoardReport() {
    this.dashboardService.getAll().subscribe(
      (ResultModel) => {
        this.TotalActives = ResultModel.TotalActives;
        this.TotalActivesPercentage = ResultModel.TotalActivesPercentage;
        this.TotalExpirated = ResultModel.TotalExpirated;
        this.TotalExpiratedPercentage = ResultModel.TotalExpiratedPercentage;
        this.TotalFinished = ResultModel.TotalFinished;
        this.TotalFinishedPercentage = ResultModel.TotalFinishedPercentage;
        this.Total = ResultModel.Total;

        // Forzar Angular a detectar los cambios
        this.cd.detectChanges();
      },
      (error) => {}
    );
  }
}
