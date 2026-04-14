import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UpsertUserCommand } from 'app/features/security/user/application/commands/upsert-user.command';
import { UserFormViewModel } from 'app/features/security/user/application/view-models/user-form.viewmodel';
import { User } from 'app/features/security/user/domain/entities/user';
import { ValidationService } from 'app/shared/validators/validation.service';

@Component({
  selector: 'app-user-edit-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-edit-modal.component.html',
  styleUrl: './user-edit-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [UserFormViewModel],
})
export class UserEditModalComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<UserEditModalComponent, UpsertUserCommand | null>);
  private readonly user      = inject<User>(MAT_DIALOG_DATA);
  private readonly fb        = inject(FormBuilder);

  readonly vm         = inject(UserFormViewModel);
  readonly validation = inject(ValidationService);

  readonly validationMessages = this.vm.validationMessages;

  submitting = signal(false);

  form = this.fb.group({
    fullName:       ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    lastName:       ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    secondLastName: [''],
    username:       [{ value: '', disabled: true }],
    email:          ['', [Validators.required, Validators.email]],
    countryId:      ['', Validators.required],
    dependencyId:   ['', Validators.required],
    status:         [''],
  });

  async ngOnInit(): Promise<void> {
    await this.vm.loadCatalogs();
    this.form.patchValue({
      fullName:       this.user.fullName,
      lastName:       this.user.lastName,
      secondLastName: this.user.secondLastName ?? '',
      username:       this.user.username,
      email:          this.user.email,
      countryId:      this.user.country?.id?.toString() ?? '',
      dependencyId:   this.user.dependency?.id?.toString() ?? '',
      status:         this.user.status,
    });
  }

  submit(): void {
    if (this.form.invalid || this.submitting()) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const command = this.vm.buildCommand(this.form.getRawValue());
    this.dialogRef.close(command);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
