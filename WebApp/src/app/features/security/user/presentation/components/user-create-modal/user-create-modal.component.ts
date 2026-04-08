import { DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UpsertUserCommand } from 'app/features/security/user/application/commands/upsert-user.command';
import { UserFormViewModel } from 'app/features/security/user/application/view-models/user-form.viewmodel';
import { ValidationService } from 'app/shared/validators/validation.service';
@Component({
  selector: 'app-user-create-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-create-modal.component.html',
  styleUrl: './user-create-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCreateModalComponent implements OnInit {
  private readonly dialogRef = inject(DialogRef<UpsertUserCommand | null>);
  private readonly fb = inject(FormBuilder);

  vm = inject(UserFormViewModel);
  validation = inject(ValidationService);

  validationMessages = this.vm.validationMessages;

  isSubmitting = signal(false);

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    secondLastName: [''],
    username: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    password: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    countryId: ['', Validators.required],
    dependencyId: ['', Validators.required],
    roleId: [''],
    status: ['Active'],
    expirationDate: [''],
  });

  async ngOnInit() {
    await this.vm.loadCatalogs();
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
