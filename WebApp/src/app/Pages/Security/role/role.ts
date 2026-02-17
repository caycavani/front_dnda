import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BasePaginatedComponent } from '../../Shared/pagination/base-paginated.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { RoleModel } from './models/role.model';
import { Observable } from 'rxjs';
import { RoleFilterField } from './constants/role.constants';
import { UserFilterField } from '../user/constants/user.constants';
import { RoleService } from './services/role.service';
import { Dialog } from '@angular/cdk/dialog';
import { RoleCreateModalComponent } from './components/role-create/role-create-modal.component';
import { ToastrService } from 'ngx-toastr';
import { UserEditModalComponent } from '../user/components/user-edit/user-edit-modal.component';

@Component({
  selector: 'app-role',
  standalone: true,
  imports: [MatPaginatorModule],
  templateUrl: './role.html',
  styleUrl: './role.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Role extends BasePaginatedComponent<RoleModel, RoleFilterField> {
  private roleService = inject(RoleService);
  private dialog = inject(Dialog);
  private toastr = inject(ToastrService);

  queryMap: Record<RoleFilterField, (value: string) => Observable<RoleModel | RoleModel[]>> = {
    id: (v) => this.roleService.getById(Number(v)),
    role: (v) => this.roleService.getById(Number(v)),
  };

  setFilterFieldEvent(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as RoleFilterField);
  }

  override load(page: number, size: number) {
    const f = this.filters.filterField();
    const v = this.filters.filterValue();

    if (!f || !v) {
      this.roleService.getAll(page, size).subscribe((resp) => {
        this.data.set([...resp.content]);
        this.pagination.updateFromServer(resp.totalElements);
      });
      return;
    }

    const queryFn = this.queryMap[f as RoleFilterField];

    queryFn(v).subscribe((resp: RoleModel | RoleModel[]) => {
      const list = Array.isArray(resp) ? resp : [resp];
      this.data.set([...list]);
      this.pagination.updateFromServer(list.length);
    });
  }

  onDelete(id: number | undefined) {
    // if (!confirm('¿Seguro que deseas eliminar este usuario?')) return;
    // this.roleService.delete(id).subscribe({
    //   next: () => {
    //     const updated = this.data().map((u) => (u.id === id ? { ...u, status: 'Inactive' } : u));
    //     this.data.set([...updated]);
    //     alert('Usuario inactivado correctamente');
    //   },
    //   error: (err) => {
    //     const msg = err?.error || 'Ocurrió un error inesperado.';
    //     alert(msg);
    //   },
    // });
  }

  openCreateModal() {
    const dialogRef = this.dialog.open<RoleModel | null>(RoleCreateModalComponent);

    dialogRef.closed.subscribe((created) => {
      if (!created) return;

      alert('Rol creado correctamente');

      this.pagination.updateTotal(this.pagination.total() + 1);

      if (this.pagination.page() !== 0) {
        this.pagination.page.set(0);
        this.load(0, this.pagination.size());
        return;
      }

      this.data.set([created, ...this.data()].slice(0, this.pagination.size()));
    });
  }

  onManageRoles(user: RoleModel) {
    // this.dialog
    //   .open<UserRolesModalResult>(UserRolesModalComponent, { data: user })
    //   .closed.subscribe((result) => {
    //     if (!result) {
    //       console.warn('El modal se cerró sin cambios');
    //       return;
    //     }
    //     this.data.set(
    //       this.data().map((u) => {
    //         if (u.id !== user.id) return u;
    //         const updatedUser = {
    //           ...u,
    //           dependency: result.dependency ? this.mapDependency(result.dependency) : u.dependency,
    //           role: result.role ? this.mapRole(result.role) : u.role,
    //         };
    //         alert('Usuario actualizado correctamente');
    //         console.log('Usuario actualizado:', updatedUser);
    //         return updatedUser;
    //       })
    //     );
    //   });
  }

  openEditModal(user: RoleModel) {
    this.dialog
      .open<RoleModel>(UserEditModalComponent, { data: user })
      .closed.subscribe((updated) => {
        if (!updated) return;
        alert('Usuario actualizado correctamente');
        this.data.set(this.data().map((u) => (u.id === updated.id ? updated : u)));
      });
  }
}
