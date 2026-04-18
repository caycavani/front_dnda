import { Injectable, computed, inject, signal } from '@angular/core';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';
import { DependencyRef } from 'app/features/correspondence/_shared/domain/references/dependency-ref';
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

  readonly selectedIds = signal<number[]>([]);
  readonly hasSelection = computed(() => this.selectedIds().length > 0);

  readonly officials = signal<Official[]>([]);
  readonly dependencies = signal<DependencyRef[]>([]);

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

  setSelectedIds(ids: number[]): void {
    this.selectedIds.set(ids);
  }

  /**
   * Acepta una lista de correspondencias secuencialmente.
   * Los exitosos se eliminan de la tabla. Los fallidos se notifican pero no se eliminan.
   */
  async accept(items: Correspondence[]): Promise<void> {
    for (const item of items) {
      this.startProcessing(item.id);
    }

    let successCount = 0;

    for (const item of items) {
      try {
        const result = await this.facade.accept(item.id);

        if (result.ok) {
          this.removeCorrespondence(item.id);
          successCount++;
        } else {
          this.notificationService.show({
            type: 'error',
            message: 'features.correspondence.validation.acceptError',
            detail: `Radicado ${item.radicationCode}: ${result.error.message}`,
          });
        }
      } catch (error: any) {
        this.notificationService.show({
          type: 'error',
          message: 'features.correspondence.validation.acceptError',
          detail: `Radicado ${item.radicationCode}: ${extractHttpError(error)}`,
        });
      } finally {
        this.finishProcessing(item.id);
      }
    }

    if (successCount > 0) {
      this.notificationService.show({
        type: 'success',
        message: 'features.correspondence.validation.acceptSuccess',
      });
    }

    this.selectedIds.set([]);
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
        this.notificationService.show({
          type: 'success',
          message: 'features.correspondence.validation.rejectSuccess',
        });
        return;
      }

      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.validation.rejectError',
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

  async loadOfficials(dependencyId: number): Promise<void> {
    const result = await this.facade.getOfficials(dependencyId);
    if (result.ok) {
      this.officials.set(result.value);
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
  }

  async loadDependencies(): Promise<void> {
    const result = await this.facade.getDependencies();
    if (result.ok) {
      this.dependencies.set(result.value);
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
  }

  async externalDispatch(
    correspondenceId: number,
    destinataryUserId: number,
    comments: string,
    origenDependencyId: number,
    destinataryDependencyId: number,
  ): Promise<void> {
    const result = await this.facade.externalDispatch(
      correspondenceId, destinataryUserId, comments, origenDependencyId, destinataryDependencyId,
    );
    if (result.ok) {
      this.removeCorrespondence(correspondenceId);
      this.selectedIds.set([]);
      this.notificationService.show({ type: 'success', message: 'Despacho externo realizado correctamente' });
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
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
