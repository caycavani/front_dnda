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
import { COUNTRY_PROVIDERS } from '../../application/country.providers';
import { CountryListViewModel } from '../../application/view-models/country-list.viewmodel';
import { Country } from '../../domain/entities/country.entity';
import {
  CountryModalComponent,
  CountryModalData,
  CountryModalResult,
} from '../components/country-modal/country-modal.component';

@Component({
  standalone: true,
  selector: 'app-country-list',
  templateUrl: './country-list.page.html',
  styleUrl: './country-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [COUNTRY_PROVIDERS],
  imports: [AppDataTableComponent],
})
export class CountryListPage implements OnInit {
  protected readonly vm      = inject(CountryListViewModel);
  private readonly dialog    = inject(MatDialog);
  private readonly injector  = inject(Injector);

  protected readonly showFilters = signal(false);
  protected readonly nameFilter  = signal('');

  readonly tableConfig: TableConfig<Country> = {
    columns: [
      { key: 'name',      label: 'Nombre',     type: 'text' },
      { key: 'isoCode',   label: 'Código ISO',  type: 'code' },
      {
        key: 'stateName', label: 'Estado', type: 'badge',
        badgeClass: (item) => item.stateName?.toLowerCase() ?? '',
      },
    ],
    actions: [
      {
        label: 'Editar',
        icon: '✏️',
        actionType: 'edit',
        handler: (item) => this.openEditModal(item),
      },
      {
        label: 'Eliminar',
        icon: '🗑️',
        actionType: 'delete',
        handler: (item) => this.vm.remove(item.countryId),
      },
    ],
    headerActions: [
      {
        label:   'Crear país',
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
    const dialogRef = this.dialog.open<CountryModalComponent, CountryModalData, CountryModalResult | null>(
      CountryModalComponent,
      {
        data:         { mode: 'create' },
        injector:     this.injector,
        width:        '420px',
        disableClose: true,
      },
    );

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;

    const country = await this.vm.create(result);
    if (country) this.vm.prependCountry(country);
  }

  async openEditModal(entity: Country): Promise<void> {
    const dialogRef = this.dialog.open<CountryModalComponent, CountryModalData, CountryModalResult | null>(
      CountryModalComponent,
      {
        data:         { mode: 'edit', country: entity },
        injector:     this.injector,
        width:        '420px',
        disableClose: true,
      },
    );

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;

    const updated: Country = { ...entity, ...result };
    const success = await this.vm.update(updated);
    if (success) this.vm.replaceCountry(updated);
  }
}
