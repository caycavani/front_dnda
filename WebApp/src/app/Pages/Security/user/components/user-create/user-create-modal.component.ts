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
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-user-create-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-create-modal.component.html',
  styleUrl: './user-create-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserCreateModalComponent implements OnInit {
  private dialogRef = inject(DialogRef<UserModel | null>);
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private userRoleSerivce = inject(UserRoleService);
  private dependencyService = inject(DependencyService);
  private roleService = inject(RoleService);
  private countryService = inject(CountryService);
  public validation = inject(ValidationService);
  private toastr = inject(ToastrService);

  user = inject(DIALOG_DATA) as UserModel | null;
  dependencies = signal<DependencyModel[]>([]);
  roles = signal<RoleModel[]>([]);
  countries = signal<CountryModel[]>([]);
  validationMessages = AUTH_VALIDATION_MESSAGES;
  isSubmitting = false;

  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    secondLastName: ['', [Validators.maxLength(100)]],
    userName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    password: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    countryId: ['', [Validators.required]],
    dependencyId: ['', [Validators.required]],
    roleId: ['', [Validators.required]],
    status: ['1'],
    expirationDate: [new Date().toISOString()],
  });
  ngOnInit(): void {
    this.loadData();
  }
  loadData() {
    this.dependencyService.getAll().subscribe((d) => this.dependencies.set(d));
    this.countryService.getAll().subscribe((c) => this.countries.set(c));
    this.roleService.getAll().subscribe((r) => this.roles.set(r.content));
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

    this.createUserWithOptionalRole().subscribe({
      next: (createdUser) => {
        this.isSubmitting = false;
        this.dialogRef.close(createdUser);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.handleError(err);
      },
    });
  }

  private createUserWithOptionalRole() {
    const roleId = this.form.value.roleId;
    const userRequest = this.buildUserRequest();
    console.log('request del front:', userRequest);
    return this.userService.add(userRequest).pipe(
      tap((createdUser) => {
        console.log('RESPONSE del backend:', createdUser);
        console.log('ID del usuario:', createdUser.id);
      }),
      switchMap((createdUser) =>
        roleId
          ? this.assignRole(createdUser.id, roleId).pipe(map(() => createdUser))
          : of(createdUser)
      )
    );
  }
  private assignRole(userId: number, roleId: string) {
    console.log(userId);
    console.log(roleId);
    const userRole: UserRoleUpsertDto = { UserId: userId, RolId: Number(roleId), State: true };
    return this.userRoleSerivce.add(userRole);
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
      dependencyId: v.dependencyId ? Number(v.dependencyId) : null,
      status: v.status ? Number(v.status) : null,
      expirationDate: v.expirationDate ?? null,
    };
  }
  private handleError(err: unknown) {
    alert('Error al crear el usuario o asignar rol');
    console.error(err);
  }
}
