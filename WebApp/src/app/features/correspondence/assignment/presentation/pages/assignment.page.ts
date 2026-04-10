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
import { CORRESPONDENCE_MODAL_PROVIDERS } from 'app/features/correspondence/entries/application/correspondence-modal.providers';
import { CorrespondenceModalComponent } from 'app/features/correspondence/entries/presentation/components/correspondence-modal/correspondence-modal.component';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { ExpandField, TableConfig } from 'app/features/correspondence/_shared/domain/table-config';
import { CorrespondenceTableComponent } from 'app/features/correspondence/_shared/presentation/components/correspondence-table/correspondence-table.component';
import { ASSIGNMENT_PROVIDERS } from '../../application/assignment.providers';
import { AssignmentViewModel } from '../../application/view-models/assignment.viewmodel';
import {
  AssignDialogData,
  AssignOfficialDialogComponent,
} from '../components/assign-official-dialog/assign-official-dialog.component';

@Component({
  selector: 'app-assignment',
  standalone: true,
  imports: [CorrespondenceTableComponent],
  templateUrl: './assignment.page.html',
  styleUrl: './assignment.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ASSIGNMENT_PROVIDERS, CORRESPONDENCE_MODAL_PROVIDERS],
})
export class AssignmentPage implements OnInit {
  private readonly matDialog = inject(MatDialog);
  private readonly injector = inject(Injector);

  protected readonly vm = inject(AssignmentViewModel);
  protected readonly showFilters = signal(false);

  readonly tableConfig: TableConfig<Correspondence> = {
    columns: [
      { key: 'radicationCode',            label: 'Radicado',         type: 'code' },
      { key: 'stateInDays',               label: 'SLA',              type: 'sla' },
      { key: 'createdDate',               label: 'Fecha Radicación', type: 'date', dateFormat: 'dd/MM/yyyy HH:mm' },
      { key: 'destinationDependencyName', label: 'Asignado a' },
      { key: 'stateName',                 label: 'Estado',           type: 'badge',
        badgeClass: (item) => item.stateName.toLowerCase() },
    ],
    actions: [
      { label: 'Ver', icon: '👁️', actionType: 'view', handler: (item) => this.openViewModal(item) },
    ],
    headerActions: [
      {
        label: 'Asignar seleccionados',
        icon: '👤',
        type: 'primary',
        handler: () => this.openAssignDialog(),
        visible: () => this.vm.selectedIds().length > 0,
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
      { label: 'Remitente',   value: item.remitterName },
      { label: 'Dependencia', value: item.destinationDependencyName },
      { label: 'Proceso',     value: item.processTypeName },
      { label: 'Asunto',      value: item.subject ?? '' },
    ],
  };

  openViewModal(item: Correspondence): void {
    this.matDialog.open(CorrespondenceModalComponent, {
      data: { mode: 'view', correspondence: item },
      injector: this.injector,
      width: '90vw',
      minWidth: '600px',
      maxWidth: '900px',
      disableClose: true,
    });
  }

  ngOnInit(): void {
    this.vm.load();
    this.vm.loadOfficials();
  }

  toggleAdvancedFilters(): void {
    this.showFilters.update((v) => !v);
  }

  onSearch(): void {
    this.vm.search();
  }

  clearSearch(): void {
    this.vm.clearFilters();
    this.showFilters.set(false);
  }

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook §4.4.
  async openAssignDialog(): Promise<void> {
    const dialogData: AssignDialogData = { officials: this.vm.officials() };

    const dialogRef = this.matDialog.open(AssignOfficialDialogComponent, {
      data: dialogData,
      injector: this.injector,
      width: '480px',
      disableClose: true,
    });

    const officialId = await firstValueFrom(dialogRef.afterClosed());
    if (officialId === null || officialId === undefined) return;

    this.vm.assign(this.vm.selectedIds(), officialId);
  }
}
