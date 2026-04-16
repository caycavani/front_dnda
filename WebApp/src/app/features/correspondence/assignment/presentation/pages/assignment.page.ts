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
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { CORRESPONDENCE_MODAL_PROVIDERS } from 'app/features/correspondence/entries/application/correspondence-modal.providers';
import { CorrespondenceModalComponent } from 'app/features/correspondence/entries/presentation/components/correspondence-modal/correspondence-modal.component';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { ExpandField, TableConfig } from 'app/shared/domain/table-config';
import { CorrespondenceTableComponent } from 'app/features/correspondence/_shared/presentation/components/correspondence-table/correspondence-table.component';
import { ASSIGNMENT_PROVIDERS } from '../../application/assignment.providers';
import { AssignmentViewModel } from '../../application/view-models/assignment.viewmodel';
import {
  AssignDialogData,
  AssignDialogResult,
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
  private readonly notificationService = inject(NotificationService);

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
      { label: 'Ver',          icon: '👁️', actionType: 'view', handler: (item) => this.openViewModal(item) },
      { label: 'Hacer reparto', icon: '👤', actionType: 'edit', handler: (item) => this.openAssignDialog([item.id!]) },
    ],
    headerActions: [
      {
        label: 'Exportar Excel',
        icon: 'assets/svg/excel.svg',
        type: 'success',
        handler: () => this.vm.exportExcel(),
      },
      {
        label: 'Hacer reparto',
        icon: '👥',
        type: 'primary',
        handler: () => this.openAssignDialog(this.vm.selectedIds()),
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
  async openAssignDialog(ids: number[]): Promise<void> {
    if (ids.length === 0) {
      this.notificationService.show({
        type: 'warning',
        message: 'Selecciona al menos un radicado para hacer el reparto',
      });
      return;
    }

    const dependencyId = this.vm.correspondences()
      .find((c) => ids.includes(c.id!))?.destinationDependencyId;

    if (!dependencyId) return;

    await this.vm.loadOfficials(dependencyId);

    const dialogData: AssignDialogData = {
      correspondenceIds: ids,
      officials: this.vm.officials(),
    };

    const dialogRef = this.matDialog.open(AssignOfficialDialogComponent, {
      data: dialogData,
      injector: this.injector,
      width: '480px',
      disableClose: true,
    });

    const result: AssignDialogResult | null = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;

    // TODO: P6 — reemplazar con vm.transfer() usando el nuevo dialog area-transfer-dialog
    // await this.vm.transfer(ids, result.officialId, result.observation, fromDependencyId, toDependencyId);
  }
}
