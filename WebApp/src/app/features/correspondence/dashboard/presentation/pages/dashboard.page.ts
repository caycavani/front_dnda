import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { DashboardViewModel } from '../../application/view-models/dashboard.viewmodel';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
  providers: [DashboardViewModel],
})
export class DashboardPage implements OnInit {
  vm = inject(DashboardViewModel);
  private router = inject(Router);

  ngOnInit(): void {
    this.vm.load();
  }

  onRadicateFilter(status: string) {
    this.router.navigate(['/DNDA/Correspondence/entries/status', status]);
  }
}
