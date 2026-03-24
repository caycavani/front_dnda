import { inject, Injectable, signal } from '@angular/core';
import { RoleFacade } from '../facades/role.facade';
import { FormBuilder, Validators } from '@angular/forms';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Role } from 'app/features/security/domain/entities/role';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';

@Injectable()
export class RoleModalViewModel {
  private readonly facade = inject(RoleFacade);
  private readonly fb = inject(FormBuilder);
  private readonly notificationService = inject(NotificationService);

  loading = signal(false);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    state: [null as boolean | null, Validators.required],
    description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]],
  });

  patchFromRole(role: Role): void {
    this.form.patchValue({
      name: role.name,
      state: role.active,
      description: role.description,
    });
  }

  isValid(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return false;
    }
    return true;
  }

  buildRole(id = 0): Role {
    const v = this.form.getRawValue();
    return new Role(id, v.name, v.description, v.state!);
  }

  async create(): Promise<Role | null> {
    if (!this.isValid()) return null;
    this.loading.set(true);
    try {
      const role = await this.facade.createRole(this.buildRole());
      this.notificationService.show({
        type: 'success',
        message: 'features.security.roles.create.success',
      });
      return role;
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.security.roles.create.error',
        detail: extractHttpError(error),
      });
      return null;
    } finally {
      this.loading.set(false);
    }
  }

  async update(id: number): Promise<boolean> {
    if (!this.isValid()) return false;
    this.loading.set(true);
    try {
      await this.facade.updateRole(this.buildRole(id));
      this.notificationService.show({
        type: 'success',
        message: 'features.security.roles.update.success',
      });
      return true;
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.security.roles.update.error',
        detail: extractHttpError(error),
      });
      return false;
    } finally {
      this.loading.set(false);
    }
  }
}
