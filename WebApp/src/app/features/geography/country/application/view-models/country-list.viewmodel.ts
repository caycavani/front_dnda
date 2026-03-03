import { Injectable, signal, inject } from '@angular/core';
import { Country } from '../../domain/entities/country';
import { CountryFacade } from '../facades/country.facade';

@Injectable({ providedIn: 'root' })
export class CountryListViewModel {
  private readonly facade = inject(CountryFacade);

  countries = signal<Country[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  async load() {
    this.loading.set(true);
    this.error.set(null);

    try {
      const data = await this.facade.getCountriesList();
      this.countries.set(data);
    } catch {
      this.error.set('COUNTRY.LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }

  async remove(id: number) {
    this.loading.set(true);

    try {
      await this.facade.deleteCountry(id);
      await this.load();
    } catch {
      this.error.set('COUNTRY.DELETE_ERROR');
    } finally {
      this.loading.set(false);
    }
  }
}
