import { Component, inject, ChangeDetectionStrategy, OnInit, signal, Signal } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { UserModel, UserUpsertRequest } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { DependencyService } from '../../../../Correspondence/dependency/services/dependency.service';
import { RoleService } from '../../../role/services/role.service';
import { DependencyModel } from '../../../../Correspondence/dependency/models/dependency.model';
import { RoleModel } from '../../../role/models/role.model';
import { CountryService } from '../../../../Correspondence/country/services/country.service';
import { CountryModel } from '../../../../Correspondence/country/models/country.model';
import { ValidationService } from '../../../../../shared/validators/validation.service';
import { AUTH_VALIDATION_MESSAGES } from '../../../../Auth/login/constants/auth-validation-messages.const';
import { UserRoleUpsertDto } from '../../../role-user/models/user-role.model';
import { map, of, switchMap, tap } from 'rxjs';
import { UserRoleService } from '../../../role-user/services/role-permission.service';
@Component({
  selector: 'app-user-create-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-edit-modal.component.html',
  styleUrl: './user-edit-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserEditModalComponent implements OnInit {
  private dialogRef = inject(DialogRef<UserModel | null>);
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private userRoleSerivce = inject(UserRoleService);
  private countryService = inject(CountryService);
  public validation = inject(ValidationService);
  private user = inject<UserModel>(DIALOG_DATA);
  countries = signal<CountryModel[]>([]);
  validationMessages = AUTH_VALIDATION_MESSAGES;
  isSubmitting = false;

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    secondLastName: ['', [Validators.maxLength(100)]],
    userName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    password: ['', [Validators.minLength(10), Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    countryId: this.fb.control<number | null>(null, {
      validators: [Validators.required],
    }),
    status: ['1'],
    expirationDate: [new Date().toISOString()],
  });
  ngOnInit(): void {
    this.loadCatalogs();
    this.initFormFromUser();
  }
  private loadCatalogs(): void {
    this.countryService.getAll().subscribe((countries) => this.countries.set(countries));
  }
  private mapStatusToForm(status: string): string {
    switch (status) {
      case 'Active':
        return '1';
      case 'Inactive':
        return '2';
      case 'Blocked':
        return '3';
      default:
        return '1';
    }
  }

  private initFormFromUser(): void {
    if (!this.user) return;
    this.form.reset({
      fullName: this.user.fullName ?? '',
      lastName: this.user.lastName ?? '',
      secondLastName: this.user.secondLastName ?? '',
      userName: this.user.userName ?? '',
      password: '',
      email: this.user.email ?? '',
      countryId: this.user.country?.id ?? null,
      status: this.mapStatusToForm(this.user.status),
    });
  }

  cancel() {
    this.dialogRef.close(null);
  }
  onSubmit() {
    if (this.form.invalid || this.isSubmitting) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    this.saveUser().subscribe({
      next: () => {
        this.isSubmitting = false;

        const updatedUser = this.buildUpdatedUser();

        this.dialogRef.close(updatedUser);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.handleError(err);
      },
    });
  }

  private saveUser() {
    const userRequest = this.buildUserRequest();
    return this.userService.update(userRequest,this.user.id);
  }

  private mapStatusToModel(status: string | null): string {
    switch (status) {
      case '1':
        return 'Active';
      case '2':
        return 'Inactive';
      case '3':
        return 'Blocked';
      default:
        return this.user.status;
    }
  }

  private buildUserRequest(): UserUpsertRequest {
    const v = this.form.getRawValue();
    return {
      fullName: v.fullName ?? '',
      lastName: v.lastName ?? '',
      secondLastName: v.secondLastName ?? null,
      username: v.userName ?? '',
      password: v.password ?? '',
      email: v.email ?? '',
      countryId: v.countryId ? Number(v.countryId) : null,
      status: v.status ? Number(v.status) : null,
    };
  }

  private buildUpdatedUser(): UserModel {
    const v = this.form.getRawValue();

    return {
      ...this.user,
      fullName: v.fullName ?? this.user.fullName,
      lastName: v.lastName ?? this.user.lastName,
      secondLastName: v.secondLastName ?? this.user.secondLastName,
      userName: v.userName ?? this.user.userName,
      email: v.email ?? this.user.email,
      country: v.countryId
        ? {
            id: Number(v.countryId),
            name: this.countries().find((c) => c.countryId === Number(v.countryId))?.name ?? '',
          }
        : this.user.country,
      status: this.mapStatusToModel(v.status),
    };
  }

  private handleError(err: unknown) {
    alert('Error al editar el usuario');
    console.error(err);
  }
}
