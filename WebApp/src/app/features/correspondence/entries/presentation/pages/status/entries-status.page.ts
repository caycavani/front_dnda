import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EntriesStatusViewModel } from '../../../application/view-models/entries-status.viewmodel';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-entries-status',
  standalone: true,
  templateUrl: './entries-status.page.html',
  styleUrl: './entries-status.page.scss',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EntriesStatusPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly vm = inject(EntriesStatusViewModel);

  data = this.vm.data;
  loading = this.vm.loading;
  title = this.vm.title;

  async ngOnInit(): Promise<void> {
    const statusParam = this.route.snapshot.paramMap.get('status');

    if (!statusParam) return;

    await this.vm.load(statusParam);
  }

  getStatePercentage = (value: string) => this.vm.getStatePercentage(value);

  getStateClass = (value: string) => this.vm.getStateClass(value);
}
