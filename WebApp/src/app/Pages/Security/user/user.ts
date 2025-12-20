import { ChangeDetectionStrategy, Component, effect, inject, OnInit, signal } from '@angular/core';
import { UserService } from './services/user.service';
import { UserModel, UserUpsertRequest } from './models/user.model';
import { MatPaginatorModule, MatPaginatorIntl } from '@angular/material/paginator';
import { CustomPaginator } from '../../Shared/paginator/custom-paginator';
import { BasePaginatedComponent } from '../../Shared/pagination/base-paginated.component';
import { UserFilterField } from './constants/user.constants';
import { Observable } from 'rxjs';
import { UserCreateModalComponent } from './components/user-create/user-create-modal.component';
import { Dialog } from '@angular/cdk/dialog';
import { UserRolesModalComponent } from './components/user-roles/user-roles-modal.component';
import { UserRolesModalResult } from './components/user-roles/models/user-role.model';
import { DependencyRefDto } from '../../Correspondence/dependency/models/dependency.model';
import { RoleRefDto } from '../role/models/role.model';
import { UserEditModalComponent } from './components/user-edit/user-edit-modal.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [MatPaginatorModule],
  templateUrl: './user.html',
  styleUrl: './user.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: MatPaginatorIntl, useFactory: CustomPaginator }],
})
export class User extends BasePaginatedComponent<UserModel, UserFilterField> {
  private userService = inject(UserService);
  private dialog = inject(Dialog);
  private toastr = inject(ToastrService);

  queryMap: Record<UserFilterField, (value: string) => Observable<UserModel | UserModel[]>> = {
    id: (v) => this.userService.getById(Number(v)),
    username: (v) => this.userService.getById(Number(v)),
    email: (v) => this.userService.getById(Number(v)),
    fullname: (v) => this.userService.getById(Number(v)),
    status: (v) => this.userService.getById(Number(v)),
  };

  setFilterFieldEvent(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as UserFilterField);
  }

  override load(page: number, size: number) {
    const f = this.filters.filterField();
    const v = this.filters.filterValue();

    if (!f || !v) {
      this.userService.getAll(page, size).subscribe((resp) => {
        this.data.set([...resp.content]);
        this.pagination.updateFromServer(resp.totalElements);
      });
      return;
    }

    const queryFn = this.queryMap[f as UserFilterField];

    queryFn(v).subscribe((resp: UserModel | UserModel[]) => {
      const list = Array.isArray(resp) ? resp : [resp];
      this.data.set([...list]);
      this.pagination.updateFromServer(list.length);
    });
  }

  onDelete(id: number) {
    if (!confirm('¿Seguro que deseas eliminar este usuario?')) return;

    this.userService.delete(id).subscribe({
      next: () => {
        const updated = this.data().map((u) => (u.id === id ? { ...u, status: 'Inactive' } : u));

        this.data.set([...updated]);
        this.toastr.success('Usuario inactivado correctamente', 'Éxito');
      },

      error: (err) => {
        const msg = err?.error || 'Ocurrió un error inesperado.';
        this.toastr.error('Ocurrió un error. Intenta nuevamente.', 'Error');
        console.log(msg);
      },
    });
  }

  openCreateModal() {
    const dialogRef = this.dialog.open<UserModel | null>(UserCreateModalComponent);

    dialogRef.closed.subscribe((created) => {
      if (!created) return;

      this.toastr.success('Usuario creado correctamente', 'Éxito');

      this.pagination.updateTotal(this.pagination.total() + 1);

      if (this.pagination.page() !== 0) {
        this.pagination.page.set(0);
        return this.load(0, this.pagination.size());
      }

      this.data.set([created, ...this.data()].slice(0, this.pagination.size()));
    });
  }

  onManageRoles(user: UserModel) {
    this.dialog
      .open<UserRolesModalResult>(UserRolesModalComponent, { data: user })
      .closed.subscribe((result) => {
        if (!result) {
          this.toastr.warning('El modal se cerró sin cambios', 'Información');
          return;
        }

        this.data.set(
          this.data().map((u) => {
            if (u.id !== user.id) return u;

            const updatedUser = {
              ...u,
              dependency: result.dependency ? this.mapDependency(result.dependency) : u.dependency,
              role: result.role ? this.mapRole(result.role) : u.role,
            };
            this.toastr.success('Usuario actualizado correctamente', 'Éxito');

            console.log('Usuario actualizado:', updatedUser);
            return updatedUser;
          })
        );
      });
  }

  openEditModal(user: UserModel) {
    this.dialog
      .open<UserModel>(UserEditModalComponent, { data: user })
      .closed.subscribe((updated) => {
        if (!updated) return;

        this.toastr.success('Usuario actualizado correctamente', 'Éxito');

        this.data.set(this.data().map((u) => (u.id === updated.id ? updated : u)));
      });
  }

  private mapDependency(ref: { id: number; name: string }): DependencyRefDto {
    return { id: ref.id, name: ref.name };
  }

  private mapRole(ref: { id: number; name: string }): RoleRefDto {
    return { Id: ref.id, Name: ref.name };
  }
}
