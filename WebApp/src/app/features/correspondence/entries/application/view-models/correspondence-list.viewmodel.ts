import { signal, inject } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceFilterField } from 'app/Pages/Correspondence/entries/constants/correspondence.constants';

export interface UiNotification {
  type: 'success' | 'error';
  message: string;
}

export class CorrespondenceListViewModel {
  private readonly facade = inject(CorrespondenceFacade);

  correspondences = signal<Correspondence[]>([]);
  loading = signal(false);
  notification = signal<UiNotification | null>(null);

  filters = {
    filterValue: signal(''),
    filterField: signal<CorrespondenceFilterField | ''>(''),

    setValue(value: string) {
      this.filterValue.set(value);
    },

    setField(value: CorrespondenceFilterField | '') {
      this.filterField.set(value);
    },
  };

  async load(): Promise<void> {
    this.loading.set(true);

    try {
      const data = await this.facade.getAll();
      this.correspondences.set(data);
    } catch {
      this.notification.set({
        type: 'error',
        message: 'correspondence.load.error',
      });
    } finally {
      this.loading.set(false);
    }
  }

  async search(filterValue: string | null, filterField: CorrespondenceFilterField | '') {
    if (!filterValue || !filterField) {
      await this.load();
      return;
    }

    const baseList = this.correspondences();
    const filtered = baseList.filter((item) => {
      const fieldValue = String((item as any)[filterField]);
      return fieldValue.toLowerCase().includes(filterValue.toLowerCase());
    });

    this.correspondences.set(filtered);
  }

  exportExcel(): void {
    this.notification.set({
      type: 'success',
      message: 'correspondence.export.success',
    });
  }

  setFilterFieldEvent(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as CorrespondenceFilterField);
  }

  getStatePercentage(stateInDays: string): number {
    if (!stateInDays) return 0;

    const [used, total] = stateInDays.split('/').map(Number);
    if (!total) return 0;

    return Number(Math.min((used / total) * 100, 100).toFixed(2));
  }

  getStateClass(stateInDays: string): string {
    const p = this.getStatePercentage(stateInDays);

    if (p <= 40) return 'state-green';
    if (p <= 80) return 'state-yellow';
    return 'state-red';
  }

  async create(command: any): Promise<void> {
    try {
      await this.facade.create(command);
      await this.load();
      this.notification.set({
        type: 'success',
        message: 'correspondence.create.success',
      });
    } catch {
      this.notification.set({
        type: 'error',
        message: 'correspondence.create.error',
      });
    }
  }

  async update(id: number, command: any): Promise<void> {
    try {
      await this.facade.update(id, command);
      await this.load();
      this.notification.set({
        type: 'success',
        message: 'correspondence.update.success',
      });
    } catch {
      this.notification.set({
        type: 'error',
        message: 'correspondence.update.error',
      });
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.facade.delete(id);
      await this.load();
      this.notification.set({
        type: 'success',
        message: 'correspondence.delete.success',
      });
    } catch {
      this.notification.set({
        type: 'error',
        message: 'correspondence.delete.error',
      });
    }
  }

  clearNotification(): void {
    this.notification.set(null);
  }
}
