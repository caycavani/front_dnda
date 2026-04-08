import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { PasswordResetConfirmViewModel } from '../../application/view-models/password-reset-confirm.viewmodel';

@Component({
  standalone: true,
  selector: 'app-password-reset-confirm-page',
  templateUrl: './password-reset-confirm.page.html',
  styleUrl: './password-reset-confirm.page.scss',
  providers: [PasswordResetConfirmViewModel],
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordResetConfirmPage {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);

  vm = inject(PasswordResetConfirmViewModel);

  token = this.route.snapshot.queryParamMap.get('token') ?? '';

  form = this.fb.nonNullable.group({
    newPassword: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    confirmPassword: [
      '',
      [Validators.required, Validators.minLength(5), Validators.maxLength(100)],
    ],
  });

  async submit() {
    if (this.form.invalid || !this.token) {
      this.form.markAllAsTouched();
      return;
    }

    const { newPassword, confirmPassword } = this.form.getRawValue();

    await this.vm.reset(this.token, newPassword, confirmPassword);
  }
}
