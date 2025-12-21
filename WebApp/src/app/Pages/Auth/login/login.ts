import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/services/auth.service';
import { AUTH_VALIDATION_MESSAGES } from './constants/auth-validation-messages.const';
import { ValidationService } from '../../../shared/validators/validation.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login implements OnInit {
  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  public validation = inject(ValidationService);
  showPassword = false;
  private toastr = inject(ToastrService);

  // Signals
  isLoading = signal(false);

  validationMessages = AUTH_VALIDATION_MESSAGES;

  ngOnInit(): void {
    // if (this.authService.isAuthenticated()) {
    //   this.router.navigate(['/DNDA/Dashboard']);
    // }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  loginForm = this.formBuilder.group({
    userName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(20)]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
  });

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);

    const { userName, password } = this.loginForm.value;

    this.authService.login(userName!, password!).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        this.router.navigate(['/DNDA/Dashboard']);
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
    } else if (err.status === 423) {
      message = err.error;
    }

    this.toastr.error(
      'No fue posible iniciar sesión. Verifica tus credenciales e intenta nuevamente.',
      'Error'
    );

    console.error('Login error', err);
  }
}
