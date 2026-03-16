import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AreaMailboxViewModel } from '../../../application/view-models/area-mailbox.viewmodel';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { CorrespondenceAreaMailFilterField } from '../../../constants/area-mailbox.constants';
import { ENTRY_PROVIDERS } from '../../../application/entry.providers';

@Component({
  selector: 'app-area-mailbox',
  standalone: true,
  imports: [CommonModule, MatPaginatorModule],
  templateUrl: './area-mailbox.page.html',
  styleUrl: './area-mailbox.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ENTRY_PROVIDERS],
})
export class AreaMailboxPage implements OnInit {
  vm = inject(AreaMailboxViewModel);

  data = this.vm.correspondences;
  loading = this.vm.loading;

  ngOnInit(): void {
    this.vm.load();
  }

  onSearch(): void {
    this.vm.search();
  }

  onFilterChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.vm.updateFilter(value);
  }

  onPageChange(event: PageEvent): void {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  setFilterFieldEvent(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.vm.filters.setField(value as CorrespondenceAreaMailFilterField | '');
  }

  getStatePercentage = (v: string) => this.vm.getStatePercentage(v);

  getStateClass = (v: string) => this.vm.getStateClass(v);
}
