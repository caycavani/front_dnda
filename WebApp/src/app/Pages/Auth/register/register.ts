import { CommonModule, Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { REGISTER_VALIDATION_MESSAGES } from './constants/register-validation-messages.const';
import { CountryService } from '../../Correspondence/country/services/country.service';
import { DependencyService } from '../../Correspondence/dependency/services/dependency.service';
import { UserService } from '../../Security/user/services/user.service';
import { UserUpsertRequest } from '../../Security/user/models/user.model';
import { passwordsMatchValidator } from './validators/passwords-match.validator';
import { DependencyModel } from '../../Correspondence/dependency/models/dependency.model';
import { CountryModel } from '../../Correspondence/country/models/country.model';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Register implements OnInit {
  private fb = inject(FormBuilder);
  private usersService = inject(UserService);
  private countryService = inject(CountryService);
  private dependencyService = inject(DependencyService);
  private location = inject(Location);

  isLoading = signal(false);
  serverErrorMessage = signal('');

  validationMessages = REGISTER_VALIDATION_MESSAGES;

  countries: CountryModel[] = [];
  dependencies: DependencyModel[] = [];
  errorMessage = '';
  successMessage = '';

  form = this.fb.group(
    {
      firstName: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(100)]],
      secondName: ['', [Validators.minLength(20), Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(100)]],
      secondLastName: ['', [Validators.minLength(20), Validators.maxLength(100)]],
      userName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      password: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]],
      confirmPassword: ['', Validators.required],
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.minLength(10),
          Validators.maxLength(100),
        ],
      ],
      countryId: ['', Validators.required],
      dependencyId: ['', Validators.required],
      status: [1, Validators.required],
      expirationDate: [''],
    },
    { validators: [passwordsMatchValidator] }
  );

  ngOnInit(): void {
    this.loadCountries();
    this.loadDependencies();
  }

  goBack() {
    this.location.back();
  }

  loadCountries() {
    this.countryService.getAll().subscribe({
      next: (resp: CountryModel[]) => (this.countries = resp),
    });
  }

  loadDependencies() {
    this.dependencyService.getAll().subscribe({
      next: (resp: DependencyModel[]) => (this.dependencies = resp),
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.setError('Complete los campos obligatorios.');
      return;
    }

    const payload = this.form.getRawValue() as any;

    this.usersService.add(payload).subscribe({
      next: () => this.setSuccess('Usuario creado correctamente'),
      error: (err) => this.handleError(err),
    });
  }

  private setSuccess(message: string) {
    this.successMessage = message;
    this.errorMessage = '';
  }

  private setError(message: string) {
    this.errorMessage = message;
    this.successMessage = '';
  }

  private handleError(err: any) {
    const messages: Record<number, string> = {
      409: 'Ya existe un usuario con ese username o email',
      400: 'Datos enviados inválidos',
      500: 'Error en el servidor',
    };

    const msg = err.message || messages[err.status] || 'Ocurrió un error inesperado';
    this.setError(msg);
  }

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
}
