import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RoleListViewModel } from '../../application/view-models/role-list.viewmodel';
import { Dialog } from '@angular/cdk/dialog';
import { PageEvent, MatPaginator } from '@angular/material/paginator';
import { RoleCreateModalComponent } from 'app/Pages/Security/role/components/role-create/role-create-modal.component';
import { Role } from 'app/features/security/domain/entities/role';
import { UserEditModalComponent } from 'app/Pages/Security/user/components/user-edit/user-edit-modal.component';

@Component({
  selector: 'app-role-list',
  standalone: true,
  templateUrl: './role-list.page.html',
  styleUrl: './role-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [RoleListViewModel],
  imports: [MatPaginator],
})
export class RoleListPage {
  vm = inject(RoleListViewModel);
  dialog = inject(Dialog);
  selectedField = '';

  ngOnInit() {
    this.vm.load();
  }

  onPageChange(event: PageEvent) {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  onDelete(id: number) {
    this.vm.remove(id);
  }

  onSearch(value: string) {
    this.vm.setFilter(this.selectedField, value);
    this.vm.load();
  }

  onFieldChange(event: Event) {
    this.selectedField = (event.target as HTMLSelectElement).value;
  }

  openCreateModal() {
    this.dialog.open(RoleCreateModalComponent);
  }

  openEditModal(role: Role) {
    this.dialog.open(UserEditModalComponent, { data: role });
  }
}
