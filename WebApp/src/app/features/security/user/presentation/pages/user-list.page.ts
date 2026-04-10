import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { firstValueFrom } from 'rxjs';
import { USER_PROVIDERS } from '../../application/user.providers';
import { UserListViewModel } from '../../application/view-models/user-list.viewmodel';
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
  imports: [MatPaginator],
})
export class UserListPage implements OnInit {
  protected readonly vm     = inject(UserListViewModel);
  private readonly dialog   = inject(MatDialog);

  selectedField: 'id' | 'username' | null = null;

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

  onInactivate(id: number): void {
    this.vm.inactivate(id);
  }

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook §4.4.
  async openCreateModal(): Promise<void> {
    const dialogRef = this.dialog.open<UserCreateModalComponent, void, UpsertUserCommand>(
      UserCreateModalComponent,
      { disableClose: true },
    );
    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.create(result);
  }

  async openEditModal(user: User): Promise<void> {
    const dialogRef = this.dialog.open<UserEditModalComponent, User, UpsertUserCommand>(
      UserEditModalComponent,
      { data: user, disableClose: true },
    );
    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.update(user.id!, result);
  }

  async onManageRoles(user: User): Promise<void> {
    const dialogRef = this.dialog.open<UserRolesModalComponent, User, UserSecurityChangesResult>(
      UserRolesModalComponent,
      { data: user, disableClose: true },
    );
    const result = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.applySecurityChanges(user, result);
  }
}
