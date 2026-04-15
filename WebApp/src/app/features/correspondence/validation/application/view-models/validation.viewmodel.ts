import { Injectable, computed, inject, signal } from '@angular/core';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { UserSummary } from '../../domain/entities/user-summary';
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
   * Obtiene la unión de funcionarios de todas las dependencias indicadas, sin duplicados.
   * Retorna null si alguna dependencia falla y ya notificó el error.
   */
  async loadUsersForDependencies(dependencyIds: number[]): Promise<UserSummary[] | null> {
    const uniqueDependencyIds = [...new Set(dependencyIds)];
    const allUsers = new Map<number, UserSummary>();

    for (const depId of uniqueDependencyIds) {
      const result = await this.facade.getUsersByDependency(depId);
      if (!result.ok) {
        this.notificationService.show({
          type: 'error',
          message: 'features.correspondence.validation.loadUsersError',
          detail: result.error.message,
        });
        return null;
      }
      for (const user of result.value) {
        allUsers.set(user.id, user);
      }
    }

    return [...allUsers.values()];
  }

  /**
   * Acepta una lista de correspondencias secuencialmente con el funcionario y descripción dados.
   * Los exitosos se eliminan de la tabla. Los fallidos se notifican pero no se eliminan.
   */
  async acceptCorrespondences(
    ids: number[],
    userId: number,
    description: string,
  ): Promise<void> {
    for (const id of ids) {
      this.startProcessing(id);
    }

    let successCount = 0;

    for (const id of ids) {
      try {
        const result = await this.facade.accept(id, userId, description);

        if (result.ok) {
          this.removeCorrespondence(id);
          successCount++;
        } else {
          this.notificationService.show({
            type: 'error',
            message: 'features.correspondence.validation.acceptError',
            detail: result.error.message,
          });
        }
      } catch (error: any) {
        this.notificationService.show({
          type: 'error',
          message: 'features.correspondence.validation.acceptError',
          detail: extractHttpError(error) ?? undefined,
        });
      } finally {
        this.finishProcessing(id);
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
