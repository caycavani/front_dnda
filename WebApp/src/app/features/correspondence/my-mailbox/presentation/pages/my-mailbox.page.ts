import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  OnInit,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { SessionFacade } from 'app/core/session/application/session.facade';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { CORRESPONDENCE_MODAL_PROVIDERS } from 'app/features/correspondence/_shared/application/correspondence-modal.providers';
import {
  CorrespondenceModalComponent,
  CorrespondenceModalData,
} from 'app/features/correspondence/_shared/presentation/components/correspondence-modal/correspondence-modal.component';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { ExpandField, TableConfig } from 'app/shared/domain/table-config';
import { CorrespondenceTableComponent } from 'app/features/correspondence/_shared/presentation/components/correspondence-table/correspondence-table.component';
import { MY_MAILBOX_PROVIDERS } from '../../application/my-mailbox.providers';
import { MyMailboxViewModel } from '../../application/view-models/my-mailbox.viewmodel';
import {
  AreaTransferDialogComponent,
  AreaTransferDialogData,
} from '../components/area-transfer-dialog/area-transfer-dialog.component';

@Component({
  selector: 'app-my-mailbox',
  standalone: true,
  imports: [CorrespondenceTableComponent],
  templateUrl: './my-mailbox.page.html',
  styleUrl: './my-mailbox.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [MY_MAILBOX_PROVIDERS, CORRESPONDENCE_MODAL_PROVIDERS],
})
export class MyMailboxPage implements OnInit {
  private readonly matDialog = inject(MatDialog);
  private readonly injector = inject(Injector);
  private readonly notificationService = inject(NotificationService);
  private readonly session = inject(SessionFacade);

  protected readonly vm = inject(MyMailboxViewModel);
  protected readonly showFilters = signal(false);

  protected readonly canTransfer  = computed(() =>
    this.session.hasPermission(PERMISSIONS.CORRESPONDENCE.TRANSFER) ||
    this.session.hasPermission(PERMISSIONS.CORRESPONDENCE.EXTERNAL_DISPATCH),
  );
  protected readonly canCreate    = computed(() => this.session.hasPermission(PERMISSIONS.CORRESPONDENCE.CREATE));
  protected readonly canGiveOutput = computed(() => this.session.hasPermission(PERMISSIONS.CORRESPONDENCE.GIVE_OUTPUT));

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
      {
        label: 'Ver',
        icon: '👁️',
        actionType: 'view',
        handler: (item) => this.openViewModal(item),
      },
      {
        label: 'Dar salida',
        icon: '📤',
        visible: (_item) => this.canGiveOutput(),
        handler: (_item) =>
          this.notificationService.show({
            type: 'info',
            message: 'features.correspondence.myMailbox.giveOutputComingSoon',
          }),
      },
      {
        label: 'Transferir',
        icon: '🔀',
        visible: (_item) => this.canTransfer(),
        handler: (item) => this.openTransferDialog([item.id!], item),
      },
    ],
    headerActions: [
      {
        label: 'Crear correspondencia',
        icon: '➕',
        type: 'primary',
        visible: () => this.canCreate(),
        handler: () => this.openCreateModal(),
      },
      {
        label: 'Dar salida masiva',
        icon: '📤',
        type: 'primary',
        visible: () => this.vm.selectedIds().length > 0 && this.canGiveOutput(),
        handler: () =>
          this.notificationService.show({
            type: 'info',
            message: 'features.correspondence.myMailbox.giveOutputComingSoon',
          }),
      },
      {
        label: 'Transferir seleccionados',
        icon: '🔀',
        type: 'primary',
        visible: () => this.vm.selectedIds().length > 0 && this.canTransfer(),
        handler: () => this.openBulkTransferDialog(this.vm.selectedIds()),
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

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook §4.4.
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
    void this.vm.load();
  }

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

  async openTransferDialog(ids: number[], item: Correspondence): Promise<void> {
    if (!this.canTransfer()) return;
    await this.openAreaTransferDialog(ids, item);
  }

  async openBulkTransferDialog(ids: number[]): Promise<void> {
    if (ids.length === 0 || !this.canTransfer()) return;

    const first = this.vm.correspondences().find((c) => ids.includes(c.id!));
    if (!first) return;

    await this.openAreaTransferDialog(ids, first);
  }

  private async openAreaTransferDialog(ids: number[], item: Correspondence): Promise<void> {
    if (item.destinationDependencyId == null) return;

    await this.vm.loadOfficials(item.destinationDependencyId);

    const dialogData: AreaTransferDialogData = {
      correspondenceIds: ids,
      officials: this.vm.officials(),
      fromDependencyId: item.destinationDependencyId,
      toDependencyId: item.destinationDependencyId,
    };

    await firstValueFrom(
      this.matDialog
        .open(AreaTransferDialogComponent, {
          data: dialogData,
          injector: this.injector,
          width: '480px',
          disableClose: true,
        })
        .afterClosed(),
    );
  }
}
