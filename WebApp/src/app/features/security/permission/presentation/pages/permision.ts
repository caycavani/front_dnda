import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PermissionService } from './services/permission.service';
import { PermissionFilterField } from './constants/permission.constants';
import { Observable } from 'rxjs';
import { PermissionModel } from './models/permission.model';
import { BasePaginatedComponent } from '../../Shared/pagination/base-paginated.component';
import { CustomPaginator } from '../../Shared/paginator/custom-paginator';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { DialogModule } from '@angular/cdk/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { PermissionListViewModel } from '../../application/view-models/permission-list.viewmodel';

@Component({
  selector: 'app-permision',
  standalone: true,
  imports: [MatPaginatorModule, MatDialogModule, DialogModule],
  templateUrl: './permision.html',
  styleUrl: './permision.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: MatPaginatorIntl, useFactory: CustomPaginator }],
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
