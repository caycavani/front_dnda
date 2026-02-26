import { signal, inject } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { Correspondence } from '../../domain/entities/correspondence.entity';

export class CorrespondenceListViewModel {
  private readonly facade = inject(CorrespondenceFacade);

  correspondences = signal<Correspondence[]>([]);
  loading = signal(false);
  uiEvent = signal<{ type: 'success' | 'error'; key: string } | null>(null);

  async load(): Promise<void> {
    this.loading.set(true);

    try {
      const data = await this.facade.getAll();
      this.correspondences.set(data);
    } catch {
      this.uiEvent.set({ type: 'error', key: 'CORRESPONDENCE_LOAD_ERROR' });
    } finally {
      this.loading.set(false);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.facade.delete(id);
      await this.load();
      this.uiEvent.set({ type: 'success', key: 'CORRESPONDENCE_DELETED' });
    } catch {
      this.uiEvent.set({ type: 'error', key: 'CORRESPONDENCE_DELETE_ERROR' });
    }
  }
}
