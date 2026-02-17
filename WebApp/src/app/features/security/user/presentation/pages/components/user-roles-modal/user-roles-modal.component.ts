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
import { UserRolesModalResult } from './models/user-role.model';
import { UpsertUserCommand } from 'app/features/security/user/application/commands/upsert-user.command';
import { User } from 'app/features/security/user/domain/entities/User';
import { UserFormViewModel } from 'app/features/security/user/application/view-models/user-form.viewmodel';
import { UserSecurityChangesResult } from 'app/features/security/user/application/results/user-security-changes.result.ts';

@Component({
  selector: 'app-user-roles-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-roles-modal.component.html',
  styleUrl: './user-roles-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserRolesModalComponent implements OnInit {
  private dialogRef = inject(DialogRef<UserSecurityChangesResult | null>);
  private fb = inject(FormBuilder);
  private user = inject<User>(DIALOG_DATA);

  vm = inject(UserFormViewModel);

  isSubmitting = signal(false);

  form = this.fb.group({
    dependencyId: [0],
    roleId: [0],
  });

  async ngOnInit() {
    await this.vm.loadCatalogs();
    this.patchForm();
  }

  private patchForm() {
    this.form.patchValue({
      dependencyId: this.user.dependency?.id ?? null,
      roleId: this.user.role?.id ?? null,
    });
  }

  cancel() {
    this.dialogRef.close(null);
  }

  submit() {
    if (this.isSubmitting()) return;

    this.isSubmitting.set(true);

    const raw = this.form.getRawValue();

    const result: UserSecurityChangesResult = {};

    if (raw.dependencyId !== this.user.dependency?.id) {
      result.dependencyId = raw.dependencyId;
    }

    if (raw.roleId !== this.user.role?.id) {
      result.roleId = raw.roleId;
    }

    if (!result.dependencyId && !result.roleId) {
      this.dialogRef.close(null);
      return;
    }

    this.dialogRef.close(result);
  }
}
