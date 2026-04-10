import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserFormViewModel } from 'app/features/security/user/application/view-models/user-form.viewmodel';
import { UserSecurityChangesResult } from 'app/features/security/user/application/results/user-security-changes.result';
import { User } from 'app/features/security/user/domain/entities/user';

@Component({
  selector: 'app-user-roles-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-roles-modal.component.html',
  styleUrl: './user-roles-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [UserFormViewModel],
})
export class UserRolesModalComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<UserRolesModalComponent, UserSecurityChangesResult | null>);
  private readonly user      = inject<User>(MAT_DIALOG_DATA);
  private readonly fb        = inject(FormBuilder);

  readonly vm = inject(UserFormViewModel);

  submitting = signal(false);

  form = this.fb.group({
    dependencyId: [0],
    roleId:       [0],
  });

  async ngOnInit(): Promise<void> {
    await this.vm.loadCatalogs();
    this.form.patchValue({
      dependencyId: this.user.dependency?.id ?? null,
      roleId:       this.user.role?.id       ?? null,
    });
  }

  submit(): void {
    if (this.submitting()) return;
    this.submitting.set(true);

    const raw    = this.form.getRawValue();
    const result: UserSecurityChangesResult = {};

    if (raw.dependencyId !== this.user.dependency?.id) result.dependencyId = raw.dependencyId;
    if (raw.roleId       !== this.user.role?.id)       result.roleId       = raw.roleId;

    if (!result.dependencyId && !result.roleId) {
      this.dialogRef.close(null);
      return;
    }

    this.dialogRef.close(result);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
