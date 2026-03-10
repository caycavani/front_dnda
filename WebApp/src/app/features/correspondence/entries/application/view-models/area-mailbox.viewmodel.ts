import { inject, Injectable, signal } from '@angular/core';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceFacade } from '../facades/correspondence.facade';

export interface UiNotification {
  type: 'success' | 'error';
  message: string;
}

@Injectable()
export class AreaMailboxViewModel {
  private readonly facade = inject(CorrespondenceFacade);

  loading = signal(false);
  data = signal<Correspondence[]>([]);
  page = signal(0);
  size = signal(10);
  total = signal(0);
  notification = signal<UiNotification | null>(null);

  private readonly filterField = signal<CorrespondenceFilterField | ''>('');
  private readonly filterValue = signal('');

  async load(): Promise<void> {
    this.loading.set(true);
    try {
      const result = await this.facade.getAll(this.page(), this.size());
      this.data.set(result.items);
      this.total.set(result.total);
    } catch {
      this.notification.set({ type: 'error', message: 'Error al cargar correspondencias' });
    } finally {
      this.loading.set(false);
    }
  }

  setFilterValue(value: string): void {
    this.filterValue.set(value);
  }

  setFilterField(field: string): void {
    this.filterField.set(field as CorrespondenceFilterField);
  }

  async search(): Promise<void> {
    const value = this.filterValue();
    const field = this.filterField();

    if (!value || field === '') {
      await this.load();
      return;
    }

    this.loading.set(true);

    try {
      const result = await this.facade.searchMailbox(field, value);
      this.data.set(result);
    } finally {
      this.loading.set(false);
    }
  }

  getStatePercentage(stateInDays: string): number {
    if (!stateInDays) return 0;

    const [used, total] = stateInDays.split('/').map(Number);
    if (!total) return 0;

    return Math.min((used / total) * 100, 100);
  }

  getStateClass(stateInDays: string): string {
    const percentage = this.getStatePercentage(stateInDays);

    if (percentage <= 40) return 'state-green';
    if (percentage <= 80) return 'state-yellow';
    return 'state-red';
  }
}
