import { signal, inject } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { Correspondence } from '../../domain/entities/correspondence.entity';

export interface UiNotification {
  type: 'success' | 'error';
  message: string;
}

export class CorrespondenceListViewModel {
  private readonly facade = inject(CorrespondenceFacade);

  correspondences = signal<Correspondence[]>([]);
  loading = signal(false);
  notification = signal<UiNotification | null>(null);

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
