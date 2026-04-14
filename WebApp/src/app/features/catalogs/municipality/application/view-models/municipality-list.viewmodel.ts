import { Injectable, computed, inject, signal } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Departament } from '../../../departament/domain/entities/departament.entity';
import { DepartamentFacade } from '../../../departament/application/facades/departament.facade';
import { Municipality } from '../../domain/entities/municipality.entity';
import { MunicipalityFacade } from '../facades/municipality.facade';

@Injectable()
export class MunicipalityListViewModel {
  private readonly facade              = inject(MunicipalityFacade);
  private readonly departamentFacade   = inject(DepartamentFacade);
  private readonly notificationService = inject(NotificationService);

  municipalities = signal<Municipality[]>([]);
  departaments   = signal<Departament[]>([]);
  page           = signal(0);
  size           = signal(10);
  total          = signal(0);
  loading        = signal(false);

  readonly nameFilter             = signal('');
  readonly filteredMunicipalities = computed(() => {
    const f = this.nameFilter().toLowerCase().trim();
    return f ? this.municipalities().filter((m) => m.name.toLowerCase().includes(f)) : this.municipalities();
  });

  search(name: string): void { this.nameFilter.set(name); }
  clearSearch(): void        { this.nameFilter.set(''); }

  async load(): Promise<void> {
    this.loading.set(true);
    try {
      const [munResult, deptResult] = await Promise.all([
        this.facade.getAll(this.page(), this.size()),
        this.departamentFacade.getAll(0, 500),
      ]);
      this.municipalities.set(munResult.items);
      this.total.set(munResult.total);
      this.departaments.set(deptResult.items);
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.municipality.loadError',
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
    data: Omit<Municipality, 'municipalityId' | 'departamentName' | 'stateName'>,
  ): Promise<Municipality | null> {
    try {
      const municipality = await this.facade.create(data);
      this.notificationService.show({
        type:    'success',
        message: 'features.catalogs.municipality.createSuccess',
      });
      return municipality;
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.municipality.createError',
        detail:  extractHttpError(error),
      });
      return null;
    }
  }

  async update(municipality: Municipality): Promise<boolean> {
    try {
      await this.facade.update(municipality);
      this.notificationService.show({
        type:    'success',
        message: 'features.catalogs.municipality.updateSuccess',
      });
      return true;
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.municipality.updateError',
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
        message: 'features.catalogs.municipality.deleteSuccess',
      });
      await this.load();
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.catalogs.municipality.deleteError',
        detail:  extractHttpError(error),
      });
    }
  }

  prependMunicipality(m: Municipality): void {
    this.municipalities.update((list) => [m, ...list]);
    this.total.update((t) => t + 1);
  }

  replaceMunicipality(m: Municipality): void {
    this.municipalities.update((list) =>
      list.map((item) => (item.municipalityId === m.municipalityId ? m : item)),
    );
  }
}
