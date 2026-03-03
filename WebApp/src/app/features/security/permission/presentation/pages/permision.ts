import { DialogModule } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { PermissionListViewModel } from '../../application/view-models/permission-list.viewmodel';

@Component({
  selector: 'app-permision',
  standalone: true,
  imports: [MatPaginatorModule, MatDialogModule, DialogModule],
  templateUrl: './permision.html',
  styleUrl: './permision.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: MatPaginatorIntl }],
})
export class Permision {
  vm = inject(PermissionListViewModel);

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
