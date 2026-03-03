import { Injectable, signal, inject } from '@angular/core';
import { MunicipalityFacade } from '../facades/municipality.facade';
import { Municipality } from '../../domain/entities/municipality';

@Injectable({ providedIn: 'root' })
export class MunicipalityListViewModel {
  private readonly facade = inject(MunicipalityFacade);

  municipalitys = signal<Municipality[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  async load() {
    this.loading.set(true);
    this.error.set(null);

    try {
      const data = await this.facade.getMunicipalitysList();
      this.municipalitys.set(data);
    } catch {
      this.error.set('Municipality.LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }

  async remove(id: number) {
    this.loading.set(true);

    try {
      await this.facade.deleteMunicipality(id);
      await this.load();
    } catch {
      this.error.set('Municipality.DELETE_ERROR');
    } finally {
      this.loading.set(false);
    }
  }
}
