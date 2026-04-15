import { Injectable, inject, signal } from '@angular/core';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { ValidationFacade } from '../facades/validation.facade';

@Injectable()
export class ValidationViewModel {
  private readonly facade = inject(ValidationFacade);
  private readonly notificationService = inject(NotificationService);

  readonly loading = signal(false);
  readonly processingIds = signal<Set<number>>(new Set());
  readonly correspondences = signal<Correspondence[]>([]);
  readonly page = signal(0);
  readonly size = signal(10);
  readonly total = signal(0);
  readonly isSearchMode = signal(false);

  filters = {
    filterRadicado: signal(''),
    filterRemitente: signal(''),
    filterDateFrom: signal(''),
    filterDateTo: signal(''),

    setRadicado(value: string) { this.filterRadicado.set(value); },
    setRemitente(value: string) { this.filterRemitente.set(value); },
    setDateFrom(value: string) { this.filterDateFrom.set(value); },
    setDateTo(value: string) { this.filterDateTo.set(value); },
  };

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

  async search(): Promise<void> {
    // TODO: conectar busqueda con filtros al facade
    this.isSearchMode.set(true);
    await this.load();
  }

  clearFilters(): void {
    this.filters.setRadicado('');
    this.filters.setRemitente('');
    this.filters.setDateFrom('');
    this.filters.setDateTo('');
    this.isSearchMode.set(false);
    void this.load();
  }

  exportExcel(): void {
    // TODO: implementar exportacion
  }

  isProcessing(id: number): boolean {
    return this.processingIds().has(id);
  }

  async accept(id: number): Promise<void> {
    if (this.isProcessing(id)) {
      return;
    }

    this.startProcessing(id);

    try {
      const result = await this.facade.accept(id);

      if (result.ok) {
        this.removeCorrespondence(id);
        this.notificationService.show({ type: 'success', message: 'Correspondencia aceptada correctamente' });
        return;
      }

      this.notificationService.show({
        type: 'error',
        message: 'Error al aceptar la correspondencia',
        detail: result.error.message,
      });
    } finally {
      this.finishProcessing(id);
    }
  }

  async reject(id: number, reason: string): Promise<void> {
    if (this.isProcessing(id)) {
      return;
    }

    this.startProcessing(id);

    try {
      const result = await this.facade.reject(id, reason);

      if (result.ok) {
        this.removeCorrespondence(id);
        this.notificationService.show({ type: 'success', message: 'Correspondencia rechazada correctamente' });
        return;
      }

      this.notificationService.show({
        type: 'error',
        message: 'Error al rechazar la correspondencia',
        detail: result.error.message,
      });
    } finally {
      this.finishProcessing(id);
    }
  }

  changePage(pageIndex: number, pageSize: number): void {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    void this.load();
  }

  private startProcessing(id: number): void {
    this.processingIds.update((currentIds) => {
      const nextIds = new Set(currentIds);
      nextIds.add(id);
      return nextIds;
    });
  }

  private finishProcessing(id: number): void {
    this.processingIds.update((currentIds) => {
      const nextIds = new Set(currentIds);
      nextIds.delete(id);
      return nextIds;
    });
  }

  private removeCorrespondence(id: number): void {
    this.correspondences.update((items) => items.filter((item) => item.id !== id));
    this.total.update((currentTotal) => Math.max(currentTotal - 1, 0));
  }
}
