import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { TableConfig } from 'app/shared/domain/table-config';
import { AppDataTableComponent } from 'app/shared/ui/components/data-table/data-table.component';

@Component({
  selector: 'app-correspondence-table',
  standalone: true,
  imports: [AppDataTableComponent],
  template: `
    <app-data-table
      [items]="items()"
      [config]="config()"
      [total]="total()"
      [pageSize]="pageSize()"
      [pageIndex]="pageIndex()"
      [showPaginator]="!isSearchMode()"
      (pageChange)="pageChange.emit($event)"
      (selectionChange)="selectionChange.emit($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CorrespondenceTableComponent {
  items        = input.required<Correspondence[]>();
  config       = input.required<TableConfig<Correspondence>>();
  total        = input<number>(0);
  pageSize     = input<number>(10);
  pageIndex    = input<number>(0);
  isSearchMode = input<boolean>(false);

  pageChange      = output<PageEvent>();
  selectionChange = output<number[]>();
}
