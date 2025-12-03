import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/services/auth.service';
import { AUTH_VALIDATION_MESSAGES } from './constants/auth-validation-messages.const';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login implements OnInit {
  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Signals
  isLoading = signal(false);
  serverErrorMessage = signal('');

  validationMessages = AUTH_VALIDATION_MESSAGES;

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
  }

  loginForm = this.formBuilder.group({
    userName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(20)]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
  });

  get userNameControl() {
    return this.loginForm.get('userName');
  }
  get passwordControl() {
    return this.loginForm.get('password');
  }

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.serverErrorMessage.set('');

    const { userName, password } = this.loginForm.value;

    this.authService.login(userName!, password!).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        this.router.navigate(['/DNDA/Correspondence']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.handleServerError(err);
      },
    });
  }

  private handleServerError(err: any): void {
    let message = 'Error en el login';

    if (err.status === 401) {
      message = 'Usuario o contraseña incorrectos';
    } else if (err.status === 0) {
      message = 'No se puede conectar al servidor';
    } else if (err.status >= 500) {
      message = 'Error interno del servidor. Intente más tarde.';
    }

    this.serverErrorMessage.set(message);
    console.error('Login error', err);
  }

  getValidationMessage(controlName: string): string {
    const control = this.loginForm.get(controlName);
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
    const control = this.loginForm.get(controlName);
    return !!(control?.touched && control?.invalid);
  }
}
