import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Location } from '@angular/common';

import { PasswordResetRequestViewModel } from '../../application/view-models/password-reset-request.viewmodel';

@Component({
  standalone: true,
  selector: 'app-password-reset-request-page',
  templateUrl: './password-reset-request.page.html',
  styleUrl: './password-reset-request.page.scss',
  providers: [PasswordResetRequestViewModel],
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordResetRequestPage {
  private readonly fb = inject(FormBuilder);
  private readonly location = inject(Location);

  vm = inject(PasswordResetRequestViewModel);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  goBack() {
    this.location.back();
  }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email } = this.form.getRawValue();
    await this.vm.request(email);
  }
}
