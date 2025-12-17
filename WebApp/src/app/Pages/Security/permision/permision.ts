import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PermissionService } from './services/permission.service';
import { PermissionFilterField } from './constants/permission.constants';
import { Observable } from 'rxjs';
import { PermissionModel } from './models/permission.model';
import { BasePaginatedComponent } from '../../Shared/pagination/base-paginated.component';
import { CustomPaginator } from '../../Shared/paginator/custom-paginator';
import { MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { DialogModule } from '@angular/cdk/dialog';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-permision',
  standalone: true,
  imports: [MatPaginatorModule, MatDialogModule, DialogModule],
  templateUrl: './permision.html',
  styleUrl: './permision.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: MatPaginatorIntl, useFactory: CustomPaginator }],
})
export class Permision extends BasePaginatedComponent<PermissionModel, PermissionFilterField> {
  private permissionService = inject(PermissionService);

  queryMap: Record<
    PermissionFilterField,
    (value: string) => Observable<PermissionModel | PermissionModel[]>
  > = {
    id: (v) => this.permissionService.getById(Number(v)),
    permissionName: (v) => this.permissionService.getById(Number(v)),
    httpMethod: (v) => this.permissionService.getById(Number(v)),
  };

  setFilterFieldEvent(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as PermissionFilterField);
  }

  override load(page: number, size: number) {
    const f = this.filters.filterField();
    const v = this.filters.filterValue();

    if (!f || !v) {
      this.permissionService.getAll(page, size).subscribe((resp) => {
        this.data.set([...resp.content]);
        this.pagination.updateFromServer(resp.totalElements);
      });
      return;
    }

    const queryFn = this.queryMap[f as PermissionFilterField];

    queryFn(v).subscribe((resp: PermissionModel | PermissionModel[]) => {
      const list = Array.isArray(resp) ? resp : [resp];
      this.data.set([...list]);
      this.pagination.updateFromServer(list.length);
    });
  }
}
