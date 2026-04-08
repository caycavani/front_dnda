import { Injectable, inject, signal } from '@angular/core';
import { UserFacade } from '../facades/user.facade';
import { CountryRef } from '../../domain/references/country-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { RoleRef } from '../../domain/references/role-ref';
import { User } from '../../domain/entities/user';
import { UpsertUserCommand } from '../commands/upsert-user.command';
import { UserStatus } from '../../domain/enums/user-status';
import { AUTH_VALIDATION_KEYS } from 'app/features/identity/login/presentation/validation/auth-validation.keys';

@Injectable({ providedIn: 'root' })
export class UserFormViewModel {
  private readonly facade = inject(UserFacade);

  countries = signal<CountryRef[]>([]);
  dependencies = signal<DependencyRef[]>([]);
  roles = signal<RoleRef[]>([]);

  loading = signal(false);
  submitting = signal(false);
  editingUser = signal<User | null>(null);
  validationMessages = AUTH_VALIDATION_KEYS;

  async loadCatalogs() {
    this.loading.set(true);

    try {
      const [countries, dependencies, roles] = await this.facade.getCatalogs();

      this.countries.set(countries);
      this.dependencies.set(dependencies);
      this.roles.set(roles);
    } finally {
      this.loading.set(false);
    }
  }

  setUser(user: User | null) {
    this.editingUser.set(user);
  }

  buildCommand(formValue: any): UpsertUserCommand {
    return {
      fullName: formValue.fullName,
      lastName: formValue.lastName,
      secondLastName: formValue.secondLastName || undefined,
      username: formValue.username,
      password: formValue.password || undefined,
      email: formValue.email,
      countryId: Number(formValue.countryId),
      dependencyId: Number(formValue.dependencyId),
      status: formValue.status as UserStatus,
      expirationDate: formValue.expirationDate ? new Date(formValue.expirationDate) : null,
    };
  }
}
