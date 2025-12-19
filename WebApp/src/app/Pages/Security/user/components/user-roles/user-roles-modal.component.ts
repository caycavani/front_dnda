import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
  ChangeDetectorRef,
  signal,
} from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { finalize, forkJoin, Observable, of } from 'rxjs';

import { DependencyService } from '../../../../Correspondence/dependency/services/dependency.service';
import { RoleService } from '../../../role/services/role.service';

import { DependencyModel } from '../../../../Correspondence/dependency/models/dependency.model';
import { RoleModel } from '../../../role/models/role.model';
import { UserService } from '../../services/user.service';
import { UserModel, UserUpsertRequest } from '../../models/user.model';
import { UserRoleService } from '../../../role-user/services/role-permission.service';
import { UserRoleUpsertDto } from '../../../role-user/models/user-role.model';
import { UserRolesModalResult } from './models/user-role.model';

@Component({
  selector: 'app-user-roles-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-roles-modal.component.html',
  styleUrl: './user-roles-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserRolesModalComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(DialogRef);

  private dependencyService = inject(DependencyService);
  private roleService = inject(RoleService);
  private roleUserService = inject(UserRoleService);
  private userService = inject(UserService);

  dependencies = signal<DependencyModel[]>([]);
  roles = signal<RoleModel[]>([]);

  selectedPermissions: number[] = [];

  isSubmitting = false;
  private user = inject<UserModel>(DIALOG_DATA);

  form = this.fb.group({
    dependenciaId: this.fb.control<number | null>(null),
    roleId: this.fb.control<number | null>(null),
  });

  ngOnInit(): void {
    this.loadInitialData();
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  togglePermission(permissionId: number, checked: boolean): void {
    this.selectedPermissions = checked
      ? [...this.selectedPermissions, permissionId]
      : this.selectedPermissions.filter((id) => id !== permissionId);
  }

  private loadInitialData(): void {
    forkJoin({
      dependencies: this.dependencyService.getAll(),
      roles: this.roleService.getAll(),
    }).subscribe(({ dependencies, roles }) => {
      this.dependencies.set(dependencies);
      this.roles.set(roles.content);

      this.patchFormWithUser();
    });
  }

  private patchFormWithUser(): void {
    this.form.patchValue({
      dependenciaId: this.user.dependency?.id ?? null,
      roleId: this.user.role?.Id ?? null,
    });
  }

  private hasSomethingToSave(): boolean {
    const { dependenciaId, roleId } = this.form.value;

    const dependencyChanged = dependenciaId !== null && dependenciaId !== this.user.dependency?.id;

    const roleChanged = roleId !== null && roleId !== this.user.role?.Id;

    return dependencyChanged || roleChanged || this.selectedPermissions.length > 0;
  }

  private executeSaveOperations(): Observable<unknown> {
    const operations: Observable<unknown>[] = [];

    const { dependenciaId, roleId } = this.form.getRawValue();

    if (dependenciaId !== null && dependenciaId !== this.user.dependency?.id) {
      operations.push(this.saveDependency(dependenciaId));
    }

    if (roleId !== null && roleId !== this.user.role?.Id) {
      operations.push(this.saveRole(roleId));
    }

    return operations.length ? forkJoin(operations) : of(null);
  }

  private saveDependency(dependenciaId: number): Observable<unknown> {
    const payload = this.buildUserUpsertRequest(dependenciaId);
    return this.userService.update(payload, this.user.id);
  }

  private saveRole(roleId: number): Observable<unknown> {
    const payload = this.buildUserRolRequest(roleId);
    return this.roleUserService.update(this.user.id, payload);
  }

  private buildUserRolRequest(roleId: number): UserRoleUpsertDto {
    return {
      RolId: roleId,
      UserId: this.user.id,
    };
  }

  private mapStatus(status: string): number {
    switch (status) {
      case 'Active':
        return 1;
      case 'Inactive':
        return 2;
      case 'Blocked':
        return 3;
      default:
        return 1;
    }
  }

  private buildUserUpsertRequest(dependencyId?: number | null): UserUpsertRequest {
    return {
      fullName: this.user.fullName,
      lastName: this.user.lastName,
      secondLastName: this.user.secondLastName,
      username: this.user.userName,
      email: this.user.email,
      countryId: this.user.country?.id ?? null,
      dependencyId: dependencyId ?? this.user.dependency?.id ?? null,
      status: this.mapStatus(this.user.status),
    };
  }

  private buildResult(): UserRolesModalResult | null {
    const { dependenciaId, roleId } = this.form.value;

    const dependency = dependenciaId
      ? this.dependencies().find((d) => d.dependencyId === Number(dependenciaId))
      : undefined;

    const role = roleId ? this.roles().find((r) => r.Id === Number(roleId)) : undefined;

    const dependencyResult =
      dependency && dependency.dependencyId != null
        ? { id: dependency.dependencyId, name: dependency.name }
        : null;

    const roleResult = role && role.Id != null ? { id: role.Id, name: role.Name } : null;

    if (!dependencyResult && !roleResult && this.selectedPermissions.length === 0) {
      return null;
    }

    return {
      dependency: dependencyResult,
      role: roleResult,
    };
  }

  save(): void {
    if (this.isSubmitting || !this.hasSomethingToSave()) return;

    this.isSubmitting = true;

    this.executeSaveOperations()
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: () => {
          const result = this.buildResult();
          this.dialogRef.close(result);
        },
        error: (err) => {
          console.error(err);
          this.dialogRef.close(null);
        },
      });
  }
}
