import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule,RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Register implements OnInit{
  private fb = inject(FormBuilder);
  private usersService = inject(UsersService);
  private countryService = inject(CountryService);
  private dependencyService = inject(DependencyServvice);

  countries: any[] = [];
  dependencies: any[] = [];
  errorMessage = '';
  successMessage = '';

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    secondLastName: [''],
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(8)]],
    email: ['', [Validators.required, Validators.email]],
    countryId: ['', Validators.required],
    dependencyId: ['', Validators.required],
  });

  ngOnInit(): void {
    this.loadCountries();
    this.loadDependencies();
  }

  loadCountries() {
    this.countryService.getCountries().subscribe({
      next: (resp: any) => (this.countries = resp),
    });
  }

  loadDependencies() {
    this.dependencyService.getDependencies().subscribe({
      next: (resp: any) => (this.dependencies = resp),
    });
  }

  submit() {
    if (this.form.invalid) {
      this.errorMessage = 'Complete los campos obligatorios.';
      return;
    }

    this.usersService.register(this.form.value).subscribe({
      next: (response) => {
        if (response.status === 201) {
          this.successMessage = 'Usuario creado correctamente';
        }
      },
      error: (err) => {
        if (err.status === 409) {
          this.errorMessage = 'Ya existe un usuario con ese username o email';
        } else {
          this.errorMessage = 'Ocurrió un error inesperado';
        }
      },
    });
  }
}
