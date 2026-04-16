import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  OnInit,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { ENTRY_PROVIDERS } from '../../application/entry.providers';
import { CorrespondenceListViewModel } from '../../application/view-models/correspondence-list.viewmodel';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import {
  ExpandField,
  TableConfig,
} from 'app/shared/domain/table-config';
import { CorrespondenceTableComponent } from 'app/features/correspondence/_shared/presentation/components/correspondence-table/correspondence-table.component';
import {
  CorrespondenceModalComponent,
  CorrespondenceModalData,
} from '../components/correspondence-modal/correspondence-modal.component';

@Component({
  standalone: true,
  selector: 'app-correspondence-list',
  templateUrl: './correspondence-list.page.html',
  styleUrl: './correspondence-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CorrespondenceTableComponent],
  providers: [ENTRY_PROVIDERS],
})
export class CorrespondenceListPage implements OnInit {
  private readonly injector = inject(Injector);
  private readonly matDialog = inject(MatDialog);

  protected readonly vm = inject(CorrespondenceListViewModel);
  protected readonly showFilters = signal(false);

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook section 4.4.
  readonly tableConfig: TableConfig<Correspondence> = {
    columns: [
      { key: 'radicationCode', label: 'Radicado', type: 'code' },
      { key: 'stateInDays', label: 'SLA', type: 'sla' },
      { key: 'createdDate', label: 'Fecha Radicacion', type: 'date', dateFormat: 'dd/MM/yyyy HH:mm' },
      { key: 'assignedToName', label: 'Asignado a' },
      {
        key: 'stateName',
        label: 'Estado',
        type: 'badge',
        badgeClass: (item) => item.stateName.toLowerCase(),
      },
    ],
    actions: [
      { label: 'Ver', icon: '👁️', actionType: 'view', handler: (item) => this.openViewModal(item) },
      { label: 'Editar', icon: '✏️', actionType: 'edit', handler: (item) => this.openEditModal(item) },
      { label: 'Correo', icon: '✉️', handler: (_item) => {} },
      { label: 'Imprimir sticker', icon: '🖨️', handler: (item) => void this.vm.printSticker(item) },
      { label: 'Eliminar', icon: '🗑️', actionType: 'delete', handler: (item) => this.vm.remove(item.id!) },
    ],
    headerActions: [
      {
        label: 'Crear correspondencia',
        icon: '➕',
        type: 'primary',
        handler: () => this.openCreateModal(),
      },
      {
        label: 'Exportar Excel',
        icon: 'assets/svg/excel.svg',
        type: 'success',
        handler: () => this.vm.exportExcel(),
      },
    ],
    showCheckbox: true,
    showExpand: true,
    expandContent: (item): ExpandField[] => [
      { label: 'Remitente', value: item.remitterName },
      { label: 'Dependencia', value: item.destinationDependencyName },
      { label: 'Proceso', value: item.processTypeName },
      { label: 'Asunto', value: item.subject ?? '' },
    ],
  };

  ngOnInit(): void {
    this.vm.load();
  }

  toggleAdvancedFilters(): void {
    this.showFilters.update((v) => !v);
  }

  clearSearch(): void {
    this.vm.updateFilter('');
    this.vm.load();
  }

  onSearch(): void {
    this.vm.search();
  }

  onFilterChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.vm.updateFilter(value);
  }

  setFilterFieldEvent(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.vm.filters.setField(value as CorrespondenceFilterField | '');
  }

  async openCreateModal(): Promise<void> {
    const dialogRef = this.matDialog.open<
      CorrespondenceModalComponent,
      CorrespondenceModalData,
      Correspondence | null
    >(CorrespondenceModalComponent, {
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

  openViewModal(entity: Correspondence): void {
    this.matDialog.open<CorrespondenceModalComponent, CorrespondenceModalData, null>(
      CorrespondenceModalComponent,
      {
        data: { mode: 'view', correspondence: entity },
        injector: this.injector,
        width: '90vw',
        minWidth: '600px',
        maxWidth: '900px',
        disableClose: true,
      },
    );
  }

  async openEditModal(entity: Correspondence): Promise<void> {
    const dialogRef = this.matDialog.open<
      CorrespondenceModalComponent,
      CorrespondenceModalData,
      boolean | null
    >(
      CorrespondenceModalComponent,
      {
        data: { mode: 'edit', correspondence: entity },
        injector: this.injector,
        width: '90vw',
        minWidth: '600px',
        maxWidth: '900px',
        disableClose: true,
      },
    );

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
  }
}
