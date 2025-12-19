import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { BasePaginatedComponent } from '../../Shared/pagination/base-paginated.component';
import { CustomPaginator } from '../../Shared/paginator/custom-paginator';
import { MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { DialogModule } from '@angular/cdk/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { ModuleModel } from './models/module.model';
import { ModulessionFilterField } from './constants/module.constants';
import { ModuleService } from './services/module.service';

@Component({
  selector: 'app-module',
  standalone: true,
  imports: [MatPaginatorModule, MatDialogModule, DialogModule],
  templateUrl: './module.html',
  styleUrl: './module.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: MatPaginatorIntl, useFactory: CustomPaginator }],
})
export class Module extends BasePaginatedComponent<ModuleModel, ModulessionFilterField> {
  private moduleService = inject(ModuleService);

  queryMap: Record<
    ModulessionFilterField,
    (value: string) => Observable<ModuleModel | ModuleModel[]>
  > = {
    id: (v) => this.moduleService.getById(Number(v)),
    name: (v) => this.moduleService.getById(Number(v)),
  };

  setFilterFieldEvent(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as ModulessionFilterField);
  }

  override load(page: number, size: number) {
    const f = this.filters.filterField();
    const v = this.filters.filterValue();

    if (!f || !v) {
      this.moduleService.getAll(page, size).subscribe((resp) => {
        this.data.set([...resp.content]);
        this.pagination.updateFromServer(resp.totalElements);
      });
      return;
    }

    const queryFn = this.queryMap[f as ModulessionFilterField];

    queryFn(v).subscribe((resp: ModuleModel | ModuleModel[]) => {
      const list = Array.isArray(resp) ? resp : [resp];
      this.data.set([...list]);
      this.pagination.updateFromServer(list.length);
    });
  }
}
