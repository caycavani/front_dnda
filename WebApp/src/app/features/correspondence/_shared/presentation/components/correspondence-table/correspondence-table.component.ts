import { DatePipe, NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  signal,
} from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import {
  ExpandField,
  TableColumn,
  TableConfig,
} from 'app/features/correspondence/_shared/domain/table-config';
import { CorrespondenceDetailComponent } from '../correspondence-detail/correspondence-detail.component';

@Component({
  selector: 'app-correspondence-table',
  standalone: true,
  imports: [NgClass, DatePipe, MatPaginatorModule, CorrespondenceDetailComponent],
  templateUrl: './correspondence-table.component.html',
  styleUrl: './correspondence-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CorrespondenceTableComponent {
  items = input.required<Correspondence[]>();
  config = input.required<TableConfig<Correspondence>>();
  total = input<number>(0);
  pageSize = input<number>(10);
  pageIndex = input<number>(0);
  isSearchMode = input<boolean>(false);

  pageChange = output<PageEvent>();
  selectionChange = output<number[]>();

  // Internal UI state — purely visual, not domain state
  private selectedIds = signal<Set<number>>(new Set());
  private expandedIds = signal<Set<number>>(new Set());

  getValue(item: Correspondence, col: TableColumn<Correspondence>): any {
    return (item as any)[col.key];
  }

  getExpandFields(item: Correspondence): ExpandField[] {
    return this.config().expandContent?.(item) ?? [];
  }

  getColspan(): number {
    const cfg = this.config();
    return (
      (cfg.showCheckbox ? 1 : 0) +
      cfg.columns.length +
      (cfg.actions.length ? 1 : 0)
    );
  }

  isIconPath(icon: string): boolean {
    return icon.includes('/') || icon.endsWith('.svg') || icon.endsWith('.png');
  }

  isSelected(id: number): boolean {
    return this.selectedIds().has(id);
  }

  isExpanded(id: number): boolean {
    return this.expandedIds().has(id);
  }

  isAllSelected(): boolean {
    const data = this.items();
    return data.length > 0 && data.every((i) => i.id !== null && this.selectedIds().has(i.id!));
  }

  isIndeterminate(): boolean {
    const selected = this.selectedIds().size;
    const total = this.items().length;
    return selected > 0 && selected < total;
  }

  toggleAll(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      const allIds = this.items()
        .map((i) => i.id)
        .filter((id): id is number => id !== null);
      this.selectedIds.set(new Set(allIds));
      this.selectionChange.emit(allIds);
    } else {
      this.selectedIds.set(new Set());
      this.selectionChange.emit([]);
    }
  }

  toggleItem(id: number): void {
    const set = new Set(this.selectedIds());
    set.has(id) ? set.delete(id) : set.add(id);
    this.selectedIds.set(set);
    this.selectionChange.emit([...set]);
  }

  toggleExpand(id: number): void {
    const set = new Set(this.expandedIds());
    set.has(id) ? set.delete(id) : set.add(id);
    this.expandedIds.set(set);
  }
}
