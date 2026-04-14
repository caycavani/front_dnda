import { Injectable, computed, inject, signal } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Country } from '../../domain/entities/country.entity';
import { CountryFacade } from '../facades/country.facade';

@Injectable()
export class CountryListViewModel {
  private readonly facade              = inject(CountryFacade);
  private readonly notificationService = inject(NotificationService);

  countries = signal<Country[]>([]);
  page      = signal(0);
  size      = signal(10);
  total     = signal(0);
  loading   = signal(false);

  readonly nameFilter       = signal('');
  readonly filteredCountries = computed(() => {
    const f = this.nameFilter().toLowerCase().trim();
    return f ? this.countries().filter((c) => c.name.toLowerCase().includes(f)) : this.countries();
  });

  search(name: string): void { this.nameFilter.set(name); }
  clearSearch(): void        { this.nameFilter.set(''); }

  async load(): Promise<void> {
    this.loading.set(true);
    try {
      const result = await this.facade.getAll(this.page(), this.size());
      this.countries.set(result.items);
      this.total.set(result.total);
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.country.loadError',
        detail:  extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  changePage(pageIndex: number, pageSize: number): void {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    this.load();
  }

  async create(data: Omit<Country, 'countryId' | 'stateName'>): Promise<Country | null> {
    try {
      const country = await this.facade.create(data);
      this.notificationService.show({
        type:    'success',
        message: 'features.catalogs.country.createSuccess',
      });
      return country;
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.country.createError',
        detail:  extractHttpError(error),
      });
      return null;
    }
  }

  async update(country: Country): Promise<boolean> {
    try {
      await this.facade.update(country);
      this.notificationService.show({
        type:    'success',
        message: 'features.catalogs.country.updateSuccess',
      });
      return true;
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.country.updateError',
        detail:  extractHttpError(error),
      });
      return false;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.facade.remove(id);
      this.notificationService.show({
        type:    'success',
        message: 'features.catalogs.country.deleteSuccess',
      });
      await this.load();
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.country.deleteError',
        detail:  extractHttpError(error),
      });
    }
  }

  prependCountry(country: Country): void {
    this.countries.update((list) => [country, ...list]);
    this.total.update((t) => t + 1);
  }

  replaceCountry(country: Country): void {
    this.countries.update((list) =>
      list.map((c) => (c.countryId === country.countryId ? country : c)),
    );
  }
}
