import { inject, Injectable, signal } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { CorrespondenceStatusFilterField } from '../../constants/entries-status.constants';

@Injectable()
export class EntriesStatusViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly notificationService = inject(NotificationService);
  private readonly currentStatus = signal('');
  readonly isSearchMode = signal(false);

  loading = signal(false);
  correspondences = signal<Correspondence[]>([]);
  title = signal('');
  page = signal(0);
  size = signal(10);
  total = signal(0);

  filters = {
    filterValue: signal(''),
    filterField: signal<CorrespondenceStatusFilterField | ''>(''),

    setValue(value: string) {
      this.filterValue.set(value);
    },

    setField(value: CorrespondenceStatusFilterField | '') {
      this.filterField.set(value);
    },
  };

  async search(): Promise<void> {
    const filterValue = this.filters.filterValue();
    const filterField = this.filters.filterField();

    if (!filterValue || filterField === '') {
      await this.load(this.currentStatus());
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

  private readonly STATUS_MAP: Record<string, number> = {
    active: 1,
    inactive: 2,
    expired: 3,
  };

  private readonly TITLE_MAP: Record<string, string> = {
    active: 'Radicados Activos',
    inactive: 'Radicados Próximos a Vencer',
    expired: 'Radicados Vencidos',
  };

  async load(statusParam: string): Promise<void> {
    const status = this.STATUS_MAP[statusParam];

    if (!status) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.entries.status.load.error',
        detail: 'Estado inválido',
      });
      return;
    }

    this.currentStatus.set(statusParam);
    this.loading.set(true);

    try {
      this.title.set(this.TITLE_MAP[statusParam]);
      const result = await this.facade.getByStatus(status);
      this.correspondences.set(result);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.entries.status.load.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  getStatePercentage(stateInDays: string): number {
    if (!stateInDays) return 0;
    console.log(stateInDays);
    const [used, total] = stateInDays.split('/').map(Number);

    if (!total || total === 0) return 0;

    const percentage = Math.min((used / total) * 100, 100);

    return Number(percentage.toFixed(2));
  }

  changePage(pageIndex: number, pageSize: number): void {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    this.load(this.currentStatus());
  }

  getStateClass(stateInDays: string): string {
    const percentage = this.getStatePercentage(stateInDays);

    if (percentage <= 40) return 'state-green';
    if (percentage <= 80) return 'state-yellow';
    return 'state-red';
  }
}
