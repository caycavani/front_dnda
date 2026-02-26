import { signal, inject } from '@angular/core';
import { ProcessTypeFacade } from '../facades/process-type.facade';
import { ProcessType } from '../../domain/entities/process-type.entity';

export class ProcessTypeListViewModel {
  private readonly facade = inject(ProcessTypeFacade);

  processTypes = signal<ProcessType[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  async load() {
    this.loading.set(true);

    try {
      const data = await this.facade.getAll();
      this.processTypes.set(data);
    } catch {
      this.error.set('PROCESS_TYPE_LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }
}
