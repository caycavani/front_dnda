import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  OnInit,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { firstValueFrom } from 'rxjs';
import { TableConfig } from 'app/shared/domain/table-config';
import { AppDataTableComponent } from 'app/shared/ui/components/data-table/data-table.component';
import { MUNICIPALITY_PROVIDERS } from '../../application/municipality.providers';
import { MunicipalityListViewModel } from '../../application/view-models/municipality-list.viewmodel';
import { Municipality } from '../../domain/entities/municipality.entity';
import {
  MunicipalityModalComponent,
  MunicipalityModalData,
  MunicipalityModalResult,
} from '../components/municipality-modal/municipality-modal.component';

@Component({
  standalone: true,
  selector: 'app-municipality-list',
  templateUrl: './municipality-list.page.html',
  styleUrl: './municipality-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [MUNICIPALITY_PROVIDERS],
  imports: [AppDataTableComponent],
})
export class MunicipalityListPage implements OnInit {
  protected readonly vm     = inject(MunicipalityListViewModel);
  private readonly dialog   = inject(MatDialog);
  private readonly injector = inject(Injector);

  protected readonly showFilters = signal(false);
  protected readonly nameFilter  = signal('');

  readonly tableConfig: TableConfig<Municipality> = {
    columns: [
      { key: 'name',            label: 'Nombre',       type: 'text' },
      { key: 'isoCode',         label: 'Código ISO',    type: 'code' },
      { key: 'departamentName', label: 'Departamento', type: 'text' },
      {
        key: 'stateName', label: 'Estado', type: 'badge',
        badgeClass: (item) => item.stateName?.toLowerCase() ?? '',
      },
    ],
    actions: [
      {
        label:      'Editar',
        icon:       '✏️',
        actionType: 'edit',
        handler:    (item) => this.openEditModal(item),
      },
      {
        label:      'Eliminar',
        icon:       '🗑️',
        actionType: 'delete',
        handler:    (item) => this.vm.remove(item.municipalityId),
      },
    ],
    headerActions: [
      {
        label:   'Crear municipio',
        icon:    '➕',
        type:    'primary',
        handler: () => this.openCreateModal(),
      },
    ],
    showCheckbox: false,
    showExpand:   false,
  };

  ngOnInit(): void {
    this.vm.load();
  }

  toggleAdvancedFilters(): void {
    this.showFilters.update((v) => !v);
  }

  onSearch(): void {
    this.vm.search(this.nameFilter());
  }

  clearSearch(): void {
    this.nameFilter.set('');
    this.vm.clearSearch();
  }

  onPageChange(event: PageEvent): void {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook §4.4.
  async openCreateModal(): Promise<void> {
    const dialogRef = this.dialog.open<
      MunicipalityModalComponent,
      MunicipalityModalData,
      MunicipalityModalResult | null
    >(MunicipalityModalComponent, {
      data:         { mode: 'create', departaments: this.vm.departaments() },
      injector:     this.injector,
      width:        '440px',
      disableClose: true,
    });

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;

    const municipality = await this.vm.create(result);
    if (municipality) this.vm.prependMunicipality(municipality);
  }

  async openEditModal(entity: Municipality): Promise<void> {
    const dialogRef = this.dialog.open<
      MunicipalityModalComponent,
      MunicipalityModalData,
      MunicipalityModalResult | null
    >(MunicipalityModalComponent, {
      data:         { mode: 'edit', municipality: entity, departaments: this.vm.departaments() },
      injector:     this.injector,
      width:        '440px',
      disableClose: true,
    });

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;

    const updated: Municipality = { ...entity, ...result };
    const success = await this.vm.update(updated);
    if (success) this.vm.replaceMunicipality(updated);
  }
}
