import {
  Component,
  inject,
  ChangeDetectionStrategy,
  OnInit,
  signal,
  Signal,
  computed,
} from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ValidationService } from '../../../../../shared/validators/validation.service';
import { AUTH_VALIDATION_MESSAGES } from '../../../../Auth/login/constants/auth-validation-messages.const';
import { PermissionService } from '../../../permision/services/permission.service';
import { PermissionGroup, PermissionModel } from '../../../permision/models/permission.model';
import { RoleModel } from '../../models/role.model';
import { RoleService } from '../../services/role.service';
@Component({
  selector: 'app-user-create-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './role-create-modal.component.html',
  styleUrl: './role-create-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleCreateModalComponent implements OnInit {
  private dialogRef = inject(DialogRef);
  private fb = inject(FormBuilder);
  private permissionService = inject(PermissionService);
  private roleService = inject(RoleService);
  public validation = inject(ValidationService);

  form = this.fb.group({
    Name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    Description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]],
    State: ['', Validators.required],
  });

  validationMessages = AUTH_VALIDATION_MESSAGES;
  isSubmitting = false;

  roles = signal<RoleModel[]>([]);
  permissions = signal<PermissionModel[]>([]);
  selectedPermissionIds = signal<Set<number>>(new Set());

  expandedModuleId = signal<number | null>(null);

  showPermissions = signal(false);

  permissionGroups = computed<PermissionGroup[]>(() => {
    const map = new Map<number, PermissionGroup>();

    this.permissions().forEach((p) => {
      if (!map.has(p.moduleId)) {
        map.set(p.moduleId, {
          moduleId: p.moduleId,
          module: p.module,
          permissions: [],
        });
      }
      map.get(p.moduleId)!.permissions.push(p);
    });

    return Array.from(map.values());
  });

  ngOnInit(): void {
    this.laodRoles();
    this.loadPermissionsOnce();
  }

  laodRoles() {
    this.roleService.getAll().subscribe((r) => this.roles.set(r.content));
  }

  loadPermissionsOnce() {
    if (this.permissions().length > 0) return;

    this.permissionService.getAll().subscribe((resp) => {
      this.permissions.set(resp.content);
    });
  }

  toggleModuletoggleModule(moduleId: number) {
    this.expandedModuleId.set(this.expandedModuleId() === moduleId ? null : moduleId);
  }

  togglePermission(id: number, checked: boolean) {
    const next = new Set(this.selectedPermissionIds());
    checked ? next.add(id) : next.delete(id);
    this.selectedPermissionIds.set(next);
  }

  selectAllPermissions() {
    const allIds = this.permissions().map((p) => p.id);
    this.selectedPermissionIds.set(new Set(allIds));
  }

  onBaseRoleChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const roleId = select.value;

    if (!roleId) {
      this.clearAllPermissions();
      return;
    }

    const role = this.roles().find((r) => r.Id === +roleId);
    if (!role) return;

    // const ids = role.permissions.map((p) => p.id);
    // this.selectedPermissionIds.set(new Set(ids));
  }

  isModuleFullySelected(group: PermissionGroup): boolean {
    return group.permissions.every((p) => this.selectedPermissionIds().has(p.id));
  }

  toggleModulePermissions(group: PermissionGroup, checked: boolean) {
    const next = new Set(this.selectedPermissionIds());

    group.permissions.forEach((p) => {
      checked ? next.add(p.id) : next.delete(p.id);
    });

    this.selectedPermissionIds.set(next);
  }

  clearAllPermissions() {
    this.selectedPermissionIds.set(new Set());
  }
  cancel() {
    this.dialogRef.close(null);
  }

  onSubmit() {
    if (this.form.invalid || this.isSubmitting) {
      this.form.markAllAsTouched();
      return;
    }

    const dto = {
      name: this.form.value.Name!,
      description: this.form.value.Description!,
      state: this.form.value.State!,
      permissionIds: Array.from(this.selectedPermissionIds()),
    };

    this.isSubmitting = true;

    // this.roleService.create(dto).subscribe(...)
  }
}
