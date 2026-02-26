import { Component, inject, ChangeDetectionStrategy, OnInit, signal, Signal } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { UpsertUserCommand } from 'app/features/security/user/application/commands/upsert-user.command';
import { UserFormViewModel } from 'app/features/security/user/application/view-models/user-form.viewmodel';
import { ValidationService } from 'app/shared/validators/validation.service';
import { AUTH_VALIDATION_MESSAGES } from 'app/Pages/Auth/login/constants/auth-validation-messages.const';
import { User } from '../../../domain/entities/User';
@Component({
  selector: 'app-user-create-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-edit-modal.component.html',
  styleUrl: './user-edit-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserEditModalComponent implements OnInit {
  private readonly dialogRef = inject(DialogRef<UpsertUserCommand | null>);
  private readonly fb = inject(FormBuilder);
  private readonly user = inject<User>(DIALOG_DATA);

  vm = inject(UserFormViewModel);
  validation = inject(ValidationService);

  validationMessages = AUTH_VALIDATION_MESSAGES;
  isSubmitting = signal(false);

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    secondLastName: [''],
    username: [{ value: '', disabled: true }],
    password: [''],
    email: ['', [Validators.required, Validators.email]],
    countryId: [0, Validators.required],
    dependencyId: [0, Validators.required],
    roleId: [0],
    status: ['Active'],
    expirationDate: [''],
  });

  async ngOnInit() {
    await this.vm.loadCatalogs();
    this.initForm();
  }

  private initForm() {
    if (!this.user) return;

    this.vm.setUser(this.user);

    this.form.patchValue({
      fullName: this.user.fullName,
      lastName: this.user.lastName,
      secondLastName: this.user.secondLastName ?? '',
      username: this.user.username,
      email: this.user.email,
      countryId: this.user.country?.id,
      dependencyId: this.user.dependency?.id,
      roleId: this.user.role?.id ?? 0,
      status: this.user.status,
      expirationDate: '',
    });
  }

  cancel() {
    this.dialogRef.close(null);
  }

  submit() {
    if (this.form.invalid || this.isSubmitting()) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    const command = this.vm.buildCommand(this.form.getRawValue());

    this.dialogRef.close(command);
  }
}
