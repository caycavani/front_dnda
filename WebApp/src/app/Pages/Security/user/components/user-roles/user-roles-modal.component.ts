import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { finalize, forkJoin, Observable, of } from 'rxjs';

import { DependencyService } from '../../../../Correspondence/dependency/services/dependency.service';
import { RoleService } from '../../../role/services/role.service';

import { DependencyModel } from '../../../../Correspondence/dependency/models/dependency.model';
import { RoleModel } from '../../../role/models/role.model';

@Component({
  selector: 'app-user-roles-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-roles-modal.component.html',
  styleUrl: './user-roles-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserRolesModalComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(DialogRef);

  private dependencyService = inject(DependencyService);
  private roleService = inject(RoleService);

  dependencies: DependencyModel[] = [];
  roles: RoleModel[] = [];

  selectedPermissions: number[] = [];

  isSubmitting = false;

  form = this.fb.group({
    dependenciaId: [null],
    roleId: [null],
  });

  ngOnInit(): void {
    this.loadInitialData();
  }

  save(): void {
    if (this.isSubmitting || !this.hasSomethingToSave()) {
      return;
    }

    this.isSubmitting = true;

    this.executeSaveOperations()
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: () => this.dialogRef.close(true),
        error: (err) => console.error(err),
      });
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
    this.loadDependencies();
    this.loadRoles();
  }

  private loadDependencies(): void {
    this.dependencyService.getAll().subscribe({
      next: (d) => (this.dependencies = d),
    });
  }

  private loadRoles(): void {
    this.roleService.getAll().subscribe({
      next: (r) => (this.roles = r.content),
    });
  }

  private hasSomethingToSave(): boolean {
    const { dependenciaId, roleId } = this.form.value;
    return !!dependenciaId || !!roleId || this.selectedPermissions.length > 0;
  }

  private executeSaveOperations(): Observable<unknown> {
    const operations: Observable<unknown>[] = [];

    const { dependenciaId, roleId } = this.form.value;

    if (dependenciaId) {
      operations.push(this.saveDependency(dependenciaId));
    }

    if (roleId) {
      operations.push(this.saveRole(roleId));
    }
    return operations.length ? forkJoin(operations) : of(null);
  }

  private saveDependency(dependenciaId: number): Observable<unknown> {
    return this.dependencyService.getById(dependenciaId);
  }

  private saveRole(roleId: number): Observable<unknown> {
    return this.roleService.getById(roleId);
  }
}
