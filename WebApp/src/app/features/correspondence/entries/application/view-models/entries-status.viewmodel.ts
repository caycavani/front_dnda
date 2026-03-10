import { inject, Injectable, signal } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { Correspondence } from '../../domain/entities/correspondence.entity';

@Injectable()
export class EntriesStatusViewModel {
  private readonly facade = inject(CorrespondenceFacade);

  loading = signal(false);
  data = signal<Correspondence[]>([]);
  title = signal('');

  private readonly STATUS_MAP: Record<string, number> = {
    active: 1,
    inactive: 2,
    expired: 3,
  };

  private readonly TITLE_MAP: Record<string, string> = {
    active: 'Radicados Activos',
    inactive: 'Radicados Próximos a Vencer',
    expired: 'Radicados Finalizados',
  };

  async load(statusParam: string): Promise<void> {
    const status = this.STATUS_MAP[statusParam];

    if (!status) {
      throw new Error('Estado inválido');
    }

    this.loading.set(true);

    try {
      this.title.set(this.TITLE_MAP[statusParam]);

      const result = await this.facade.getByStatus(status);

      this.data.set(result);
    } finally {
      this.loading.set(false);
    }
  }

  getStatePercentage(stateInDays: string): number {
    if (!stateInDays) return 0;

    const [used, total] = stateInDays.split('/').map(Number);

    if (!total || total === 0) return 0;

    const percentage = Math.min((used / total) * 100, 100);

    return Number(percentage.toFixed(2));
  }

  getStateClass(stateInDays: string): string {
    const percentage = this.getStatePercentage(stateInDays);

    if (percentage <= 40) return 'state-green';
    if (percentage <= 80) return 'state-yellow';
    return 'state-red';
  }
}
