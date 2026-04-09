import { Injectable, inject, signal } from '@angular/core';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { ValidationFacade } from '../facades/validation.facade';

@Injectable()
export class ValidationViewModel {
  private readonly facade = inject(ValidationFacade);
  private readonly notificationService = inject(NotificationService);

  readonly loading = signal(false);
  readonly correspondences = signal<Correspondence[]>([]);
  readonly page = signal(0);
  readonly size = signal(10);
  readonly total = signal(0);
  readonly isSearchMode = signal(false);

  async load(): Promise<void> {
    this.loading.set(true);
    const result = await this.facade.getAll(this.page(), this.size());
    this.loading.set(false);

    if (result.ok) {
      this.correspondences.set(result.value.items);
      this.total.set(result.value.total);
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
  }

  async accept(id: number): Promise<void> {
    const result = await this.facade.accept(id);

    if (result.ok) {
      this.correspondences.update((items) => items.filter((c) => c.id !== id));
      this.notificationService.show({ type: 'success', message: 'Correspondencia aceptada correctamente' });
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
  }

  async reject(id: number, reason: string): Promise<void> {
    const result = await this.facade.reject(id, reason);

    if (result.ok) {
      this.correspondences.update((items) => items.filter((c) => c.id !== id));
      this.notificationService.show({ type: 'success', message: 'Correspondencia rechazada' });
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
  }

  changePage(pageIndex: number, pageSize: number): void {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    this.load();
  }
}
