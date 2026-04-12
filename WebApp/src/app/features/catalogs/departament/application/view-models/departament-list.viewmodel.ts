import { Injectable, computed, inject, signal } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Country } from '../../../country/domain/entities/country.entity';
import { CountryFacade } from '../../../country/application/facades/country.facade';
import { Departament } from '../../domain/entities/departament.entity';
import { DepartamentFacade } from '../facades/departament.facade';

@Injectable()
export class DepartamentListViewModel {
  private readonly facade              = inject(DepartamentFacade);
  private readonly countryFacade       = inject(CountryFacade);
  private readonly notificationService = inject(NotificationService);

  departaments = signal<Departament[]>([]);
  countries    = signal<Country[]>([]);
  page         = signal(0);
  size         = signal(10);
  total        = signal(0);
  loading      = signal(false);

  readonly nameFilter          = signal('');
  readonly filteredDepartaments = computed(() => {
    const f = this.nameFilter().toLowerCase().trim();
    return f ? this.departaments().filter((d) => d.name.toLowerCase().includes(f)) : this.departaments();
  });

  search(name: string): void { this.nameFilter.set(name); }
  clearSearch(): void        { this.nameFilter.set(''); }

  async load(): Promise<void> {
    this.loading.set(true);
    try {
      const [deptResult, countryResult] = await Promise.all([
        this.facade.getAll(this.page(), this.size()),
        this.countryFacade.getAll(0, 200),
      ]);
      this.departaments.set(deptResult.items);
      this.total.set(deptResult.total);
      this.countries.set(countryResult.items);
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.departament.loadError',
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

  async create(
    data: Omit<Departament, 'departamentId' | 'countryName' | 'stateName'>,
  ): Promise<Departament | null> {
    try {
      const departament = await this.facade.create(data);
      this.notificationService.show({
        type:    'success',
        message: 'features.catalogs.departament.createSuccess',
      });
      return departament;
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.departament.createError',
        detail:  extractHttpError(error),
      });
      return null;
    }
  }

  async update(departament: Departament): Promise<boolean> {
    try {
      await this.facade.update(departament);
      this.notificationService.show({
        type:    'success',
        message: 'features.catalogs.departament.updateSuccess',
      });
      return true;
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.departament.updateError',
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
        message: 'features.catalogs.departament.deleteSuccess',
      });
      await this.load();
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.departament.deleteError',
        detail:  extractHttpError(error),
      });
    }
  }

  prependDepartament(dept: Departament): void {
    this.departaments.update((list) => [dept, ...list]);
    this.total.update((t) => t + 1);
  }

  replaceDepartament(dept: Departament): void {
    this.departaments.update((list) =>
      list.map((d) => (d.departamentId === dept.departamentId ? dept : d)),
    );
  }
}
