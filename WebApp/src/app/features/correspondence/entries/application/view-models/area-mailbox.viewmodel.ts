import { inject, Injectable, signal } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { CorrespondenceAreaMailFilterField } from '../../constants/area-mailbox.constants';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceFacade } from '../facades/correspondence.facade';

@Injectable()
export class AreaMailboxViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly notificationService = inject(NotificationService);
  readonly isSearchMode = signal(false);
  loading = signal(false);
  correspondences = signal<Correspondence[]>([]);
  page = signal(0);
  size = signal(10);
  total = signal(0);

  filters = {
    filterValue: signal(''),
    filterField: signal<CorrespondenceAreaMailFilterField | ''>(''),

    setValue(value: string) {
      this.filterValue.set(value);
    },

    setField(value: CorrespondenceAreaMailFilterField | '') {
      this.filterField.set(value);
    },
  };

  async load(): Promise<void> {
    this.loading.set(true);
    this.isSearchMode.set(false);
    try {
      const result = await this.facade.getAll(this.page(), this.size());
      this.correspondences.set(result.items);
      this.total.set(result.total);
    } catch {
      this.notificationService.show({ type: 'error', message: 'Error al cargar correspondencias' });
    } finally {
      this.loading.set(false);
    }
  }

  setFilterFieldEvent(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as CorrespondenceAreaMailFilterField);
  }

  async search(): Promise<void> {
    const filterValue = this.filters.filterValue();
    const filterField = this.filters.filterField();

    if (!filterValue || filterField === '') {
      await this.load();
      return;
    }

    this.isSearchMode.set(true);
    this.loading.set(true);

    try {
      const result = await this.facade.searchMailbox(filterField, filterValue);
      this.correspondences.set(result);
      this.total.set(result.length);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.list.search.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  updateFilter(value: string): void {
    this.filters.setValue(value);
  }

  getStatePercentage(stateInDays: string): number {
    if (!stateInDays) return 0;

    const [used, total] = stateInDays.split('/').map(Number);
    if (!total) return 0;

    return Math.min((used / total) * 100, 100);
  }

  changePage(pageIndex: number, pageSize: number): void {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    this.load();
  }

  getStateClass(stateInDays: string): string {
    const percentage = this.getStatePercentage(stateInDays);

    if (percentage <= 40) return 'state-green';
    if (percentage <= 80) return 'state-yellow';
    return 'state-red';
  }
}
