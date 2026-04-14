import { ChangeDetectionStrategy, Component, inject, Injector, OnInit, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { firstValueFrom } from 'rxjs';
import { TableConfig } from 'app/shared/domain/table-config';
import { AppDataTableComponent } from 'app/shared/ui/components/data-table/data-table.component';
import { Role } from 'app/features/security/domain/entities/role';
import { ROLE_PROVIDERS } from '../../application/role.providers';
import { RoleListViewModel } from '../../application/view-models/role-list.viewmodel';
import { RoleCreateModalComponent } from '../components/role-create-modal/role-create-modal.component';

@Component({
  selector: 'app-role-list',
  standalone: true,
  templateUrl: './role-list.page.html',
  styleUrl: './role-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ROLE_PROVIDERS],
  imports: [AppDataTableComponent],
})
export class RoleListPage implements OnInit {
  protected readonly vm      = inject(RoleListViewModel);
  private readonly matDialog = inject(MatDialog);
  private readonly injector  = inject(Injector);

  protected readonly showFilters = signal(false);

  readonly tableConfig: TableConfig<Role> = {
    columns: [
      { key: 'id',          label: 'ID' },
      { key: 'name',        label: 'Rol' },
      { key: 'description', label: 'Descripción' },
      {
        key: 'active', label: 'Estado', type: 'badge',
        badgeClass: (item: Role) => item.active ? 'active' : 'inactive',
        valueMap: { true: 'Activo', false: 'Inactivo' },
      },
    ],
    actions: [
      { label: 'Editar',     icon: '✏️', actionType: 'edit',   handler: (item) => this.openEditModal(item) },
      { label: 'Desactivar', icon: '🗑️', actionType: 'delete', handler: (item) => this.vm.remove(item.id) },
    ],
    headerActions: [
      { label: 'Crear Rol', icon: '➕', type: 'primary', handler: () => this.openCreateModal() },
    ],
    showCheckbox: false,
    showExpand:   false,
  };

  ngOnInit(): void {
    this.vm.load();
  }

  toggleFilters(): void {
    this.showFilters.update((v) => !v);
  }

  onSearch(): void {
    this.vm.page.set(0);
    this.vm.load();
  }

  onClear(): void {
    this.vm.setFilter('', '');
    this.vm.filterField.set(null);
    this.vm.filterValue.set('');
    this.vm.page.set(0);
    this.vm.load();
  }

  onPageChange(event: PageEvent): void {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook §4.4.
  async openCreateModal(): Promise<void> {
    const dialogRef = this.matDialog.open(RoleCreateModalComponent, {
      data: { mode: 'create' },
      injector: this.injector,
      width: '90vw',
      maxWidth: '900px',
      maxHeight: '85vh',
      disableClose: true,
    });
    const result: Role | null = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.load();
  }

  async openEditModal(role: Role): Promise<void> {
    const dialogRef = this.matDialog.open(RoleCreateModalComponent, {
      data: { mode: 'edit', role },
      injector: this.injector,
      width: '90vw',
      maxWidth: '900px',
      maxHeight: '85vh',
      disableClose: true,
    });
    const result: Role | null = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.load();
  }
}
