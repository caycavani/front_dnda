import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AreaMailboxViewModel } from '../../../application/view-models/area-mailbox.viewmodel';
import { ENTRY_PROVIDERS } from '../../../entry.providers';
import { MatPaginatorModule } from '@angular/material/paginator';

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
  private readonly vm = inject(AreaMailboxViewModel);

  data = this.vm.data;
  loading = this.vm.loading;

  ngOnInit(): void {
    this.vm.load();
  }

  setFilterValue(value: string): void {
    this.vm.setFilterValue(value);
  }

  onSearch(): void {
    this.vm.search();
  }

  setFilterFieldEvent(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.vm.setFilterField(value);
  }

  getStatePercentage = (v: string) => this.vm.getStatePercentage(v);

  getStateClass = (v: string) => this.vm.getStateClass(v);
}
