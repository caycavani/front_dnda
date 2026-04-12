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
import { DEPARTAMENT_PROVIDERS } from '../../application/departament.providers';
import { DepartamentListViewModel } from '../../application/view-models/departament-list.viewmodel';
import { Departament } from '../../domain/entities/departament.entity';
import {
  DepartamentModalComponent,
  DepartamentModalData,
  DepartamentModalResult,
} from '../components/departament-modal/departament-modal.component';

@Component({
  standalone: true,
  selector: 'app-departament-list',
  templateUrl: './departament-list.page.html',
  styleUrl: './departament-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [DEPARTAMENT_PROVIDERS],
  imports: [AppDataTableComponent],
})
export class DepartamentListPage implements OnInit {
  protected readonly vm     = inject(DepartamentListViewModel);
  private readonly dialog   = inject(MatDialog);
  private readonly injector = inject(Injector);

  protected readonly showFilters = signal(false);
  protected readonly nameFilter  = signal('');

  readonly tableConfig: TableConfig<Departament> = {
    columns: [
      { key: 'name',        label: 'Nombre',     type: 'text' },
      { key: 'isoCode',     label: 'Código ISO',  type: 'code' },
      { key: 'countryName', label: 'País',        type: 'text' },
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
        handler:    (item) => this.vm.remove(item.departamentId),
      },
    ],
    headerActions: [
      {
        label:   'Crear departamento',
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
      DepartamentModalComponent,
      DepartamentModalData,
      DepartamentModalResult | null
    >(DepartamentModalComponent, {
      data:         { mode: 'create', countries: this.vm.countries() },
      injector:     this.injector,
      width:        '440px',
      disableClose: true,
    });

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;

    const departament = await this.vm.create(result);
    if (departament) this.vm.prependDepartament(departament);
  }

  async openEditModal(entity: Departament): Promise<void> {
    const dialogRef = this.dialog.open<
      DepartamentModalComponent,
      DepartamentModalData,
      DepartamentModalResult | null
    >(DepartamentModalComponent, {
      data:         { mode: 'edit', departament: entity, countries: this.vm.countries() },
      injector:     this.injector,
      width:        '440px',
      disableClose: true,
    });

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;

    const updated: Departament = { ...entity, ...result };
    const success = await this.vm.update(updated);
    if (success) this.vm.replaceDepartament(updated);
  }
}
