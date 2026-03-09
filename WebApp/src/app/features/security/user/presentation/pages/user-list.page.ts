import { Dialog } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { firstValueFrom } from 'rxjs';
import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { UserSecurityChangesResult } from '../../application/results/user-security-changes.result';
import { UserListViewModel } from '../../application/view-models/user-list.viewmodel';
import { User } from '../../domain/entities/user';
import { UserCreateModalComponent } from '../components/user-create-modal/user-create-modal.component';
import { UserEditModalComponent } from '../components/user-edit-modal/user-edit-modal.component';
import { UserRolesModalComponent } from '../components/user-roles-modal/user-roles-modal.component';

@Component({
  standalone: true,
  selector: 'app-User-list',
  templateUrl: './user-list.page.html',
  styleUrl: './user-list.page.scss',
  providers: [UserListViewModel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatPaginator],
})
export class UserListPage implements OnInit {
  vm = inject(UserListViewModel);
  dialog = inject(Dialog);

  selectedField: 'id' | 'username' | null = null;

  ngOnInit() {
    this.vm.load();
  }

  onSearch(value: string) {
    this.vm.setFilter(this.selectedField, value);
    this.vm.load();
  }

  onFieldChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedField = value ? (value as any) : null;
  }

  onPageChange(event: PageEvent) {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  async openCreateModal() {
    const dialogRef = this.dialog.open<UpsertUserCommand>(UserCreateModalComponent);

    const result = await firstValueFrom(dialogRef.closed);

    if (!result) return;

    await this.vm.create(result);
  }

  async openEditModal(user: User) {
    const dialogRef = this.dialog.open<UpsertUserCommand, User>(UserEditModalComponent, {
      data: user,
    });

    const result = await firstValueFrom(dialogRef.closed);

    if (!result) return;

    await this.vm.update(user.id!, result);
  }

  async onManageRoles(user: User) {
    const dialogRef = this.dialog.open<UserSecurityChangesResult, User>(UserRolesModalComponent, {
      data: user,
    });

    const result = await firstValueFrom(dialogRef.closed);

    if (!result) return;

    await this.vm.applySecurityChanges(user, result);
  }

  onDelete(id: number) {
    this.vm.remove(id);
  }
}
