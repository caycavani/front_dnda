import { ChangeDetectionStrategy, Component, inject, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { firstValueFrom } from 'rxjs';
import { ExpandField, TableConfig } from 'app/shared/domain/table-config';
import { AppDataTableComponent } from 'app/shared/ui/components/data-table/data-table.component';
import { ConfirmDialogComponent, ConfirmDialogData } from 'app/shared/ui/components/confirm-dialog/confirm-dialog.component';
import { USER_PROVIDERS } from '../../application/user.providers';
import { UserListViewModel, UserTableRow } from '../../application/view-models/user-list.viewmodel';
import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { UserSecurityChangesResult } from '../../application/results/user-security-changes.result';
import { User } from '../../domain/entities/user';
import { UserCreateModalComponent } from '../components/user-create-modal/user-create-modal.component';
import { UserEditModalComponent } from '../components/user-edit-modal/user-edit-modal.component';
import { UserRolesModalComponent } from '../components/user-roles-modal/user-roles-modal.component';

@Component({
  standalone: true,
  selector: 'app-user-list',
  templateUrl: './user-list.page.html',
  styleUrl: './user-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [USER_PROVIDERS],
  imports: [AppDataTableComponent],
})
export class UserListPage implements OnInit {
  protected readonly vm      = inject(UserListViewModel);
  private readonly dialog   = inject(MatDialog);
  private readonly injector = inject(Injector);

  selectedField: 'id' | 'username' | null = null;

  readonly tableConfig: TableConfig<UserTableRow> = {
    columns: [
      { key: 'id',         label: 'ID' },
      { key: 'fullName',   label: 'Nombre completo' },
      { key: 'username',   label: 'Usuario' },
      { key: 'email',      label: 'Email' },
      { key: 'dependency', label: 'Dependencia' },
      {
        key: 'status', label: 'Estado', type: 'badge',
        badgeClass: (item) => item.status.toLowerCase(),
      },
    ],
    actions: [
      { label: 'Editar',    icon: '✏️', actionType: 'edit',   handler: (item) => this.onEdit(item) },
      { label: 'Inactivar', icon: '🗑️', actionType: 'delete', handler: (item) => this.onInactivate(item) },
      { label: 'Roles',     icon: '⚙️',                       handler: (item) => this.onManageRoles(item) },
    ],
    headerActions: [
      { label: 'Crear usuario', icon: '➕', type: 'primary', handler: () => this.openCreateModal() },
    ],
    showCheckbox: false,
    showExpand: true,
    expandContent: (item): ExpandField[] => [
      { label: 'País',  value: item.country?.name  ?? '' },
      { label: 'Rol',   value: item.role?.name     ?? 'Sin rol' },
      { label: 'Cargo', value: item.position?.name ?? 'Sin cargo' },
    ],
  };

  ngOnInit(): void {
    this.vm.load();
  }

  onSearch(value: string): void {
    this.vm.setFilter(this.selectedField, value);
    this.vm.load();
  }

  onFieldChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedField = value ? (value as any) : null;
  }

  onPageChange(event: PageEvent): void {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  async onInactivate(row: UserTableRow): Promise<void> {
    const dialogRef = this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(
      ConfirmDialogComponent,
      {
        injector: this.injector,
        data: {
          title:        'Inactivar usuario',
          message:      `¿Está seguro de que desea inactivar al usuario "${row.username}"? Esta acción no se puede deshacer.`,
          confirmLabel: 'Inactivar',
          cancelLabel:  'Cancelar',
        },
      },
    );
    const confirmed = await firstValueFrom(dialogRef.afterClosed());
    if (!confirmed) return;
    await this.vm.inactivate(row.id!);
  }

  onEdit(row: UserTableRow): void {
    const user = this.vm.users().find((u) => u.id === row.id);
    if (user) this.openEditModal(user);
  }

  onManageRoles(row: UserTableRow): void {
    const user = this.vm.users().find((u) => u.id === row.id);
    if (user) this.openManageRolesModal(user);
  }

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook §4.4.
  async openCreateModal(): Promise<void> {
    const dialogRef = this.dialog.open<UserCreateModalComponent, void, User | null>(
      UserCreateModalComponent,
      { disableClose: true, injector: this.injector },
    );
    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    this.vm.prependUser(result);
  }

  async openEditModal(user: User): Promise<void> {
    const dialogRef = this.dialog.open<UserEditModalComponent, User, UpsertUserCommand>(
      UserEditModalComponent,
      { data: user, disableClose: true, injector: this.injector },
    );
    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.update(user.id!, result);
  }

  async openManageRolesModal(user: User): Promise<void> {
    const dialogRef = this.dialog.open<UserRolesModalComponent, User, UserSecurityChangesResult>(
      UserRolesModalComponent,
      { data: user, disableClose: true, injector: this.injector },
    );
    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.applySecurityChanges(user, result);
  }
}
