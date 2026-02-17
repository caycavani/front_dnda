import { ChangeDetectionStrategy, Component, effect, inject, OnInit } from '@angular/core';
import { PageEvent, MatPaginator } from '@angular/material/paginator';
import { UserListViewModel } from '../../application/view-models/user-list.viewmodel';
import { User } from '../../domain/entities/User';
import { Dialog } from '@angular/cdk/dialog';
import { ToastrService } from 'ngx-toastr';
import { UserCreateModalComponent } from './components/user-create-modal/user-create-modal.component';
import { UpsertUserCommand } from '../../application/commands/upsert-user.command';
import { UserEditModalComponent } from './components/user-edit-modal/user-edit-modal.component';
import { firstValueFrom } from 'rxjs';
import { UserRolesModalComponent } from './components/user-roles-modal/user-roles-modal.component';
import { AssignRoleToUserCommand } from '../../application/commands/assign-role-to-user.command';
import { UserSecurityChangesResult } from '../../application/results/user-security-changes.result.ts';

@Component({
  standalone: true,
  selector: 'app-User-list',
  templateUrl: './User-list.page.html',
  styleUrl: './User-list.page.scss',
  providers: [UserListViewModel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatPaginator],
})
export class UserListPage implements OnInit {
  vm = inject(UserListViewModel);
  dialog = inject(Dialog);
  toastr = inject(ToastrService);

  selectedField: 'id' | 'username' | null = null;

  constructor() {
    effect(() => {
      const event = this.vm.uiEvent();
      if (!event) return;

      if (event.type === 'success') this.toastr.success(event.key, 'OK');
      else this.toastr.error(event.key, 'ERROR');

      this.vm.uiEvent.set(null);
    });
  }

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
