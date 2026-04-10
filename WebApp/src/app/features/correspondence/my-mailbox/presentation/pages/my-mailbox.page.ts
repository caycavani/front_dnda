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
} from 'app/features/correspondence/_shared/domain/table-config';
import { CorrespondenceTableComponent } from 'app/features/correspondence/_shared/presentation/components/correspondence-table/correspondence-table.component';
import { MY_MAILBOX_PROVIDERS } from '../../application/my-mailbox.providers';
import { MyMailboxViewModel } from '../../application/view-models/my-mailbox.viewmodel';
import {
  GiveOutputDialogComponent,
  GiveOutputDialogData,
} from '../components/give-output-dialog/give-output-dialog.component';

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

  protected readonly vm = inject(MyMailboxViewModel);
  protected readonly showFilters = signal(false);

  readonly tableConfig: TableConfig<Correspondence> = {
    columns: [
      { key: 'radicationCode', label: 'Radicado', type: 'code' },
      { key: 'createdDate', label: 'Fecha Radicación', type: 'date', dateFormat: 'dd/MM/yyyy HH:mm' },
      { key: 'remitterName', label: 'Remitente' },
      { key: 'stateName', label: 'Estado', type: 'badge', badgeClass: (item) => item.stateName.toLowerCase() },
      { key: 'stateInDays', label: 'SLA', type: 'sla' },
    ],
    actions: [
      { label: 'Ver',        icon: '👁️', actionType: 'view', handler: (item) => this.openViewModal(item) },
      { label: 'Dar salida', icon: '📤',                      handler: (item) => this.openGiveOutputDialog([item.id!]) },
      { label: 'Transferir', icon: '🔀',                      handler: (item) => this.vm.transfer(item.id!) },
    ],
    headerActions: [
      {
        label: 'Dar salida masiva',
        icon: '📤',
        type: 'primary',
        handler: () => this.openGiveOutputDialog(this.vm.selectedIds()),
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
      { label: 'Remitente', value: item.remitterName },
      { label: 'Dependencia', value: item.destinationDependencyName },
      { label: 'Proceso', value: item.processTypeName },
      { label: 'Asunto', value: item.subject ?? '' },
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
  async openGiveOutputDialog(correspondenceIds: number[]): Promise<void> {
    const dialogData: GiveOutputDialogData = { count: correspondenceIds.length };

    const dialogRef = this.matDialog.open(GiveOutputDialogComponent, {
      data: dialogData,
      injector: this.injector,
      width: '480px',
      disableClose: true,
    });

    const observations = await firstValueFrom(dialogRef.afterClosed());
    if (!observations) return;

    this.vm.giveOutput(correspondenceIds, observations);
  }
}
