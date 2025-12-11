import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PasswordResetService } from '../services/password-reset.service';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgotPassword {
  loading = signal(false);
  private fb = inject(FormBuilder);
  private passwordResetService = inject(PasswordResetService);
  private toastr = inject(ToastrService);
  private location = inject(Location);

  f = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  goBack() {
    this.location.back();
  }

  submit() {
    if (this.f.invalid) {
      this.f.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    this.passwordResetService.requestReset(this.f.value.email!).subscribe({
      next: (response) => {
        this.toastr.success('Te hemos enviado un correo con instrucciones');
        this.loading.set(false);
        console.log(response);
      },
      error: (err) => {
        console.log(err);
        console.log(err.error);
        this.toastr.error(err.error ?? 'Ocurrió un error', 'Error');
        this.loading.set(false);
      },
    });
  }

}
