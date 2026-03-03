import { inject, signal } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { FiltersStore } from 'app/Pages/Shared/filters/filters.store';

export class AreaMailboxViewModel {
  private readonly facade = inject(CorrespondenceFacade);

  loading = signal(false);
  data = signal<Correspondence[]>([]);

  private filterField = signal<CorrespondenceFilterField | ''>('');
  private filterValue = signal('');

  async load(): Promise<void> {
    this.loading.set(true);

    try {
      const result = await this.facade.getAll();
      this.data.set(result);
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
