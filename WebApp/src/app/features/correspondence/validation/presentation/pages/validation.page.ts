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
import {
  ExpandField,
  TableConfig,
} from 'app/shared/domain/table-config';
import { CorrespondenceTableComponent } from 'app/features/correspondence/_shared/presentation/components/correspondence-table/correspondence-table.component';
import { VALIDATION_PROVIDERS } from '../../application/validation.providers';
import { ValidationViewModel } from '../../application/view-models/validation.viewmodel';
import { RejectReasonDialogComponent } from '../components/reject-reason-dialog/reject-reason-dialog.component';

@Component({
  selector: 'app-validation',
  standalone: true,
  imports: [CorrespondenceTableComponent],
  templateUrl: './validation.page.html',
  styleUrl: './validation.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [VALIDATION_PROVIDERS, CORRESPONDENCE_MODAL_PROVIDERS],
})
export class ValidationPage implements OnInit {
  private readonly matDialog = inject(MatDialog);
  private readonly injector = inject(Injector);

  protected readonly vm = inject(ValidationViewModel);
  protected readonly showFilters = signal(false);

  readonly tableConfig: TableConfig<Correspondence> = {
    columns: [
      { key: 'radicationCode', label: 'Radicado', type: 'code' },
      { key: 'stateInDays', label: 'SLA', type: 'sla' },
      { key: 'createdDate', label: 'Fecha Radicacion', type: 'date', dateFormat: 'dd/MM/yyyy HH:mm' },
      { key: 'destinationDependencyName', label: 'Asignado a' },
      {
        key: 'stateName',
        label: 'Estado',
        type: 'badge',
        badgeClass: (item) => item.stateName.toLowerCase(),
      },
    ],
    actions: [
      { label: 'Ver', icon: '👁️', actionType: 'view', handler: (item) => this.onView(item) },
      {
        label: 'Aceptar',
        icon: '✅',
        handler: (item) => this.vm.accept(item.id),
        disabled: (item) => this.vm.isProcessing(item.id),
      },
      {
        label: 'Rechazar',
        icon: '❌',
        actionType: 'delete',
        handler: (item) => this.onReject(item),
        disabled: (item) => this.vm.isProcessing(item.id),
      },
    ],
    headerActions: [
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
    void this.vm.load();
  }

  toggleAdvancedFilters(): void {
    this.showFilters.update((value) => !value);
  }

  onSearch(): void {
    void this.vm.search();
  }

  clearSearch(): void {
    this.vm.clearFilters();
    this.showFilters.set(false);
  }

  onView(item: Correspondence): void {
    this.matDialog.open(CorrespondenceModalComponent, {
      data: { mode: 'view', correspondence: item },
      injector: this.injector,
      width: '90vw',
      minWidth: '600px',
      maxWidth: '900px',
      disableClose: true,
    });
  }

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook 4.4.
  async onReject(item: Correspondence): Promise<void> {
    if (this.vm.isProcessing(item.id)) {
      return;
    }

    const dialogRef = this.matDialog.open(RejectReasonDialogComponent, {
      injector: this.injector,
      width: '440px',
      disableClose: true,
    });

    const reason = await firstValueFrom(dialogRef.afterClosed());
    if (!reason) {
      return;
    }

    await this.vm.reject(item.id, reason);
  }
}
