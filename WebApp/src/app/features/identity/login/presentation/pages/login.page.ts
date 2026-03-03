import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { LoginViewModel } from '../../application/view-models/login.viewmodel';
import { ValidationService } from 'app/shared/validators/validation.service';
import { LoginFacade } from '../../application/facades/login.facade';

@Component({
  standalone: true,
  selector: 'app-login-page',
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
  imports: [ReactiveFormsModule, CommonModule],
  providers: [LoginViewModel, LoginFacade],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  vm = inject(LoginViewModel);
  validation = inject(ValidationService);
  validationMessages = this.vm.validationKeys;

  showPassword = false;

  form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(20)]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
  });

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, password } = this.form.value;

    await this.vm.login(username!, password!);

    if (!this.vm.error()) {
      this.router.navigate(['/DNDA/Dashboard']);
    }
  }
}
