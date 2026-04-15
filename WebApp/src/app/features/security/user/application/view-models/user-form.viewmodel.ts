import { Injectable, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { AUTH_VALIDATION_KEYS } from 'app/features/identity/login/presentation/validation/auth-validation.keys';
import { UserFacade } from '../facades/user.facade';
import { UpsertUserCommand } from '../commands/upsert-user.command';
import { CountryRef } from '../../domain/references/country-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { PositionRef } from '../../domain/references/position-ref';
import { RoleRef } from '../../domain/references/role-ref';
import { User } from '../../domain/entities/user';
import { UserStatus } from '../../domain/enums/user-status';

interface UserFormCommandValue {
  fullName?: string | null;
  lastName?: string | null;
  secondLastName?: string | null;
  username?: string | null;
  password?: string | null;
  email?: string | null;
  countryId?: string | number | null;
  dependencyId?: string | number | null;
  positionId?: string | number | null;
  status?: UserStatus | string | null;
  expirationDate?: string | null;
}

@Injectable()
export class UserFormViewModel {
  private readonly facade              = inject(UserFacade);
  private readonly fb                  = inject(FormBuilder);
  private readonly notificationService = inject(NotificationService);
  private catalogsLoaded               = false;

  countries    = signal<CountryRef[]>([]);
  dependencies = signal<DependencyRef[]>([]);
  positions    = signal<PositionRef[]>([]);
  roles        = signal<RoleRef[]>([]);

  loading      = signal(false);
  searching    = signal(false);
  showPassword = signal(false);
  phase        = signal<'ad' | 'full'>('ad');
  editingUser  = signal<User | null>(null);

  readonly validationMessages = AUTH_VALIDATION_KEYS;

  adForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  fullForm = this.fb.group({
    fullName:       ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    lastName:       ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    secondLastName: [''],
    username:       ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    password:       ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]],
    email:          [''],
    countryId:      ['', Validators.required],
    dependencyId:   ['', Validators.required],
    positionId:     ['', Validators.required],
  });

  async loadCatalogs(): Promise<void> {
    if (this.catalogsLoaded) {
      return;
    }

    this.loading.set(true);
    try {
      const [countries, dependencies, positions, roles] = await this.facade.getCatalogs();
      this.countries.set(countries);
      this.dependencies.set(dependencies);
      this.positions.set(positions);
      this.roles.set(roles);
      this.catalogsLoaded = true;
    } finally {
      this.loading.set(false);
    }
  }

  async searchInAD(): Promise<User | null> {
    if (this.adForm.invalid || this.searching()) {
      this.adForm.markAllAsTouched();
      return null;
    }

    this.searching.set(true);
    this.adForm.disable();

    try {
      const email = this.adForm.getRawValue().email!;
      const user  = await this.facade.create({ email });

      this.notificationService.show({ type: 'success', message: 'features.security.users.createSuccess' });
      return user;
    } catch (error: any) {
      this.adForm.enable();

      if (error?.status === 400) {
        this.notificationService.show({
          type:    'error',
          message: 'features.security.users.domainError',
          detail:  extractHttpError(error),
        });
      } else {
        this.notificationService.show({
          type:    'error',
          message: 'features.security.users.adError',
          detail:  extractHttpError(error),
        });
        await this.loadCatalogs();
        this.fullForm.patchValue({ email: this.adForm.getRawValue().email ?? '' });
        this.phase.set('full');
      }
      return null;
    } finally {
      this.searching.set(false);
    }
  }

  async submitFull(): Promise<User | null> {
    if (this.fullForm.invalid || this.searching()) {
      this.fullForm.markAllAsTouched();
      return null;
    }

    this.searching.set(true);
    this.fullForm.disable();

    try {
      const raw     = this.fullForm.getRawValue();
      const command = this.buildCommand({ ...raw, status: UserStatus.Active });
      console.log(raw);
      const user    = await this.facade.create(command);

      this.notificationService.show({ type: 'success', message: 'features.security.users.createSuccess' });
      return user;
    } catch (error: any) {
      this.fullForm.enable();
      this.notificationService.show({
        type:    'error',
        message: 'features.security.users.createError',
        detail:  extractHttpError(error),
      });
      return null;
    } finally {
      this.searching.set(false);
    }
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  setUser(user: User | null): void {
    this.editingUser.set(user);
  }

  buildCommand(formValue: UserFormCommandValue): UpsertUserCommand {
    return {
      fullName:       formValue.fullName ?? undefined,
      lastName:       formValue.lastName ?? undefined,
      secondLastName: formValue.secondLastName || undefined,
      username:       formValue.username ?? undefined,
      password:       formValue.password || undefined,
      email:          formValue.email ?? '',
      countryId:      this.parseOptionalId(formValue.countryId),
      dependencyId:   this.parseOptionalId(formValue.dependencyId),
      positionId:     this.parseOptionalId(formValue.positionId),
      status:         formValue.status as UserStatus,
      expirationDate: formValue.expirationDate ? new Date(formValue.expirationDate) : null,
    };
  }

  setCatalogSelection(controlName: 'countryId' | 'dependencyId' | 'positionId', value: string): void {
    this.fullForm.controls[controlName].setValue(value);
    this.fullForm.controls[controlName].markAsDirty();
    this.fullForm.controls[controlName].updateValueAndValidity();
  }

  private parseOptionalId(value: string | number | null | undefined): number | null {
    if (value == null || value === '') {
      return null;
    }

    const parsedValue = Number(value);
    return Number.isFinite(parsedValue) ? parsedValue : null;
  }
}
