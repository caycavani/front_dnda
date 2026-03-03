import { inject, Injectable } from '@angular/core';
import { UserCatalogRepository } from '../../domain/repositories/user-catalog.repository';
import { CatalogApi } from 'app/core/api/catalog.api';
import { CountryRef } from '../../domain/references/country-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { RoleRef } from '../../domain/references/role-ref';

@Injectable({ providedIn: 'root' })
export class UserCatalogHttpRepository implements UserCatalogRepository {
  private readonly api = inject(CatalogApi);

  async getCountries(): Promise<CountryRef[]> {
    const dtos = await this.api.getCountries();
    return dtos.map((d) => new CountryRef(d.Id, d.Name));
  }

  async getDependencies(): Promise<DependencyRef[]> {
    const dtos = await this.api.getDependencies();
    return dtos.map((d) => new DependencyRef(d.Id, d.Name));
  }

  async getRoles(): Promise<RoleRef[]> {
    const dtos = await this.api.getRoles();
    return dtos.map((d) => new RoleRef(d.Id, d.Name));
  }
}
