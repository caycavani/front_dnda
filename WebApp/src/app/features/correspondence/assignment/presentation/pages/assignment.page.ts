import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  OnInit,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { TableConfig } from 'app/features/correspondence/_shared/domain/table-config';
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
  providers: [ASSIGNMENT_PROVIDERS],
})
export class AssignmentPage implements OnInit {
  private readonly matDialog = inject(MatDialog);
  private readonly injector = inject(Injector);

  protected readonly vm = inject(AssignmentViewModel);

  readonly tableConfig: TableConfig<Correspondence> = {
    columns: [
      { key: 'radicationCode', label: 'Radicado', type: 'code' },
      { key: 'expirationDate', label: 'Fecha', type: 'date', dateFormat: 'dd/MM/yyyy' },
      { key: 'remitterName', label: 'Remitente' },
      { key: 'destinationDependencyName', label: 'Asignado a' },
      { key: 'stateName', label: 'Estado', type: 'badge', badgeClass: (item) => item.stateName.toLowerCase() },
    ],
    actions: [],
    headerActions: [
      {
        label: 'Asignar seleccionados',
        icon: '👤',
        type: 'primary',
        handler: () => this.openAssignDialog(),
        visible: () => this.vm.selectedIds().length > 0,
      },
    ],
    showCheckbox: true,
    showExpand: false,
  };

  ngOnInit(): void {
    this.vm.load();
    this.vm.loadOfficials();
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
