import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EntriesStatusViewModel } from '../../../application/view-models/entries-status.viewmodel';
import { CommonModule } from '@angular/common';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { CorrespondenceStatusFilterField } from '../../../constants/entries-status.constants';
import { ENTRY_PROVIDERS } from '../../../application/entry.providers';

@Component({
  selector: 'app-entries-status',
  standalone: true,
  templateUrl: './entries-status.page.html',
  styleUrl: './entries-status.page.scss',
  imports: [CommonModule, MatPaginatorModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ENTRY_PROVIDERS],
})
export class EntriesStatusPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  vm = inject(EntriesStatusViewModel);

  data = this.vm.correspondences;
  loading = this.vm.loading;
  title = this.vm.title;

  async ngOnInit(): Promise<void> {
    const statusParam = this.route.snapshot.paramMap.get('status');

    if (!statusParam) return;

    await this.vm.load(statusParam);
  }

  onFilterChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.vm.updateFilter(value);
  }

  setFilterFieldEvent(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.vm.filters.setField(value as CorrespondenceStatusFilterField | '');
  }

  onSearch(): void {
    this.vm.search();
  }

  onPageChange(event: PageEvent): void {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  getStatePercentage = (value: string) => this.vm.getStatePercentage(value);

  getStateClass = (value: string) => this.vm.getStateClass(value);
}
