import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { firstValueFrom } from 'rxjs';
import { ENTRY_PROVIDERS } from '../../application/entry.providers';
import { CorrespondenceListViewModel } from '../../application/view-models/correspondence-list.viewmodel';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceModalComponent } from '../components/correspondence-create-modal/correspondence-create-modal.component';

@Component({
  standalone: true,
  selector: 'app-correspondence-list',
  templateUrl: './correspondence-list.page.html',
  styleUrl: './correspondence-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatPaginatorModule],
  providers: [ENTRY_PROVIDERS],
})
export class CorrespondenceListPage implements OnInit {
  private readonly injector = inject(Injector);

  vm = inject(CorrespondenceListViewModel);
  data = this.vm.correspondences;
  private readonly matDialog = inject(MatDialog);

  selectedField: CorrespondenceFilterField | null = null;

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

  onFieldChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedField = value ? (value as CorrespondenceFilterField) : null;
  }

  async openCreateModal(): Promise<void> {
    const dialogRef = this.matDialog.open(CorrespondenceModalComponent, {
      data: { mode: 'create' },
      injector: this.injector,

      width: '90vw',
      maxWidth: '900px',

      maxHeight: '85vh',
      panelClass: 'custom-dialog',

      disableClose: true,
    });

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    this.vm.addToList(result);
  }

  setFilterFieldEvent(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.vm.filters.setField(value as CorrespondenceFilterField | '');
  }

  async openEditModal(entity: Correspondence): Promise<void> {
    const dialogRef = this.matDialog.open<CorrespondenceModalComponent, any, Correspondence>(
      CorrespondenceModalComponent,
      {
        data: { mode: 'edit', correspondence: entity },
        injector: this.injector,
        width: '90vw',
        minWidth: '600px',
        maxWidth: '900px',
      },
    );

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.update(entity.id!, result);
  }

  remove(id: number) {
    this.vm.remove(id);
  }
}
