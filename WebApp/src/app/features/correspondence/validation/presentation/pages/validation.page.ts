import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Injector,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { SessionFacade } from 'app/core/session/application/session.facade';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { CORRESPONDENCE_MODAL_PROVIDERS } from 'app/features/correspondence/_shared/application/correspondence-modal.providers';
import { CorrespondenceModalComponent } from 'app/features/correspondence/_shared/presentation/components/correspondence-modal/correspondence-modal.component';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import {
  ExpandField,
  TableConfig,
} from 'app/shared/domain/table-config';
import { CorrespondenceTableComponent } from 'app/features/correspondence/_shared/presentation/components/correspondence-table/correspondence-table.component';
import { VALIDATION_PROVIDERS } from '../../application/validation.providers';
import { ValidationViewModel } from '../../application/view-models/validation.viewmodel';
import { RejectReasonDialogComponent } from '../components/reject-reason-dialog/reject-reason-dialog.component';
import {
  ExternalTransferDialogComponent,
  ExternalTransferDialogData,
} from '../components/external-transfer-dialog/external-transfer-dialog.component';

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
  private readonly session = inject(SessionFacade);

  protected readonly vm = inject(ValidationViewModel);
  protected readonly showFilters = signal(false);

  protected readonly canValidate = computed(() =>
    this.session.hasPermission(PERMISSIONS.CORRESPONDENCE.VALIDATE),
  );
  protected readonly canExternalDispatch = computed(() =>
    this.session.hasPermission(PERMISSIONS.CORRESPONDENCE.EXTERNAL_DISPATCH),
  );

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
        badgeClass: (item) => item.stateName?.toLowerCase() ?? '',
      },
    ],
    actions: [
      { label: 'Ver', icon: '👁️', actionType: 'view', handler: (item) => this.onView(item) },
      {
        label: 'Aceptar',
        icon: '✅',
        visible: (_item) => this.canValidate() || this.canExternalDispatch(),
        handler: (item) => this.onAccept(item),
        disabled: (item) => this.vm.isProcessing(item.id),
      },
      {
        label: 'Rechazar',
        icon: '❌',
        actionType: 'delete',
        visible: (_item) => this.canValidate() && !this.canExternalDispatch(),
        handler: (item) => this.onReject(item),
        disabled: (item) => this.vm.isProcessing(item.id),
      },
      {
        label: 'Transferir',
        icon: '🔀',
        visible: (_item) => this.canExternalDispatch(),
        handler: (item) => this.openExternalTransferDialog(item),
      },
    ],
    headerActions: [
      {
        label: 'Exportar Excel',
        icon: 'assets/svg/excel.svg',
        type: 'success',
        handler: () => this.vm.exportExcel(),
      },
      {
        label: 'Aprobar seleccionados',
        type: 'primary',
        visible: () => this.canValidate() || this.canExternalDispatch(),
        handler: () => this.onApproveSelected(),
        disabled: () => !this.vm.hasSelection(),
      },
      {
        label: 'Transferir seleccionados',
        icon: '🔀',
        type: 'primary',
        visible: () => this.vm.hasSelection() && this.canExternalDispatch(),
        handler: () => this.openBulkExternalTransferDialog(this.vm.selectedIds()),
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

  async onAccept(item: Correspondence): Promise<void> {
    if (this.vm.isProcessing(item.id)) {
      return;
    }
    await this.vm.accept([item]);
  }

  async onApproveSelected(): Promise<void> {
    const ids = this.vm.selectedIds();
    if (ids.length === 0) {
      return;
    }
    const selectedItems = this.vm.correspondences().filter((c) => ids.includes(c.id));
    await this.vm.accept(selectedItems);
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

  async openExternalTransferDialog(item: Correspondence): Promise<void> {
    if (!this.canExternalDispatch()) return;

    const dialogData: ExternalTransferDialogData = {
      correspondenceId: item.id!,
      fromDependencyId: item.destinationDependencyId,
    };

    await firstValueFrom(
      this.matDialog
        .open(ExternalTransferDialogComponent, {
          data: dialogData,
          injector: this.injector,
          width: '520px',
          disableClose: true,
        })
        .afterClosed(),
    );
  }

  async openBulkExternalTransferDialog(ids: number[]): Promise<void> {
    if (ids.length === 0 || !this.canExternalDispatch()) return;

    const first = this.vm.correspondences().find((c) => ids.includes(c.id));
    if (!first) return;

    await this.openExternalTransferDialog(first);
  }
}
