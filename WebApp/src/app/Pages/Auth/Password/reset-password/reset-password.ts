import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PasswordResetService } from '../services/password-reset.service';
import { ToastrService } from 'ngx-toastr';
import { RESET_VALIDATION_MESSAGES } from './constants/reset-validation-messages.const';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResetPassword {
  loading = signal(false);
  route = inject(ActivatedRoute);
  service = inject(PasswordResetService);
  toastr = inject(ToastrService);
  fb = inject(FormBuilder);

  validationMessages = RESET_VALIDATION_MESSAGES;

  token = this.route.snapshot.queryParamMap.get('token');

  form = this.fb.nonNullable.group({
    newPassword: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    confirmPassword: [
      '',
      [Validators.required, Validators.minLength(5), Validators.maxLength(100)],
    ],
  });

  getValidationMessage(controlName: string): string {
    const control = this.form.get(controlName);
    if (!control?.touched || !control?.errors) return '';

    const errorKey = Object.keys(control.errors)[0];
    const messageConfig = (this.validationMessages as any)[controlName]?.[errorKey];

    if (!messageConfig) return 'Campo inválido';

    if (typeof messageConfig === 'function') {
      return messageConfig(control.errors[errorKey]);
    }

    return messageConfig;
  }

  shouldShowError(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control?.touched && control?.invalid);
  }

  passwordsDoNotMatch() {
    const { newPassword, confirmPassword } = this.form.value;
    return confirmPassword && newPassword !== confirmPassword;
  }

  submit() {
    if (this.form.invalid || !this.token) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.passwordsDoNotMatch()) {
      this.toastr.error('Las contraseñas no coinciden');
      return;
    }

    this.loading.set(true);

    this.service
      .resetPassword(this.token!, this.form.value.newPassword!, this.form.value.confirmPassword!)
      .subscribe({
        next: () => {
          this.toastr.success('Tu contraseña fue restablecida correctamente');
          this.loading.set(false);
        },
        error: (err) => {
          this.toastr.error(err.error || 'Error procesando la solicitud');
          this.loading.set(false);
        },
      });
  }
}
