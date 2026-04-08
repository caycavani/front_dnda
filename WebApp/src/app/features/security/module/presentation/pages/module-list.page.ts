import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ModuleListViewModel } from '../../application/view-models/module-list.viewmodel';
import { PageEvent, MatPaginator } from '@angular/material/paginator';

@Component({
  standalone: true,
  selector: 'app-module-list',
  templateUrl: './module-list.page.html',
  styleUrl: './module-list.page.scss',
  providers: [ModuleListViewModel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatPaginator],
})
export class ModuleListPage implements OnInit {
  vm = inject(ModuleListViewModel);

  selectedField = '';

  ngOnInit() {
    this.vm.load();
  }

  onSearch(value: string) {
    this.vm.setFilter(this.selectedField, value);
    this.vm.load();
  }

  onFieldChange(event: Event) {
    this.selectedField = (event.target as HTMLSelectElement).value;
  }

  onPageChange(event: PageEvent) {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }
}
