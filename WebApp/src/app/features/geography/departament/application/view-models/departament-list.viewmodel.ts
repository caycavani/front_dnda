import { Injectable, signal, inject } from '@angular/core';
import { DepartamentFacade } from '../facades/departament.facade';
import { Departament } from '../../domain/entities/departament';

@Injectable({ providedIn: 'root' })
export class DepartamentListViewModel {
  private readonly facade = inject(DepartamentFacade);

  departaments = signal<Departament[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  async load() {
    this.loading.set(true);
    this.error.set(null);

    try {
      const data = await this.facade.getDepartamentsList();
      this.departaments.set(data);
    } catch {
      this.error.set('Departament.LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }

  async remove(id: number) {
    this.loading.set(true);

    try {
      await this.facade.deleteDepartament(id);
      await this.load();
    } catch {
      this.error.set('Departament.DELETE_ERROR');
    } finally {
      this.loading.set(false);
    }
  }
}
