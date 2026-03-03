import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RoleListViewModel } from '../../application/view-models/role-list.viewmodel';
import { Dialog } from '@angular/cdk/dialog';
import { PageEvent, MatPaginator } from '@angular/material/paginator';
import { Role } from 'app/features/security/domain/entities/role';
import { UserEditModalComponent } from 'app/features/security/user/presentation/components/user-edit-modal/user-edit-modal.component';

@Component({
  selector: 'app-role-list',
  standalone: true,
  templateUrl: './role-list.page.html',
  styleUrl: './role-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [RoleListViewModel],
  imports: [MatPaginator],
})
export class RoleListPage implements OnInit {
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
    // this.dialog.open(RoleCreateModalComponent);
  }

  openEditModal(role: Role) {
    this.dialog.open(UserEditModalComponent, { data: role });
  }
}
