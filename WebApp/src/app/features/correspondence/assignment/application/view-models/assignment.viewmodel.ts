import { Injectable, inject, signal } from '@angular/core';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';
import { AssignmentFacade } from '../facades/assignment.facade';

@Injectable()
export class AssignmentViewModel {
  private readonly facade = inject(AssignmentFacade);
  private readonly notificationService = inject(NotificationService);

  readonly loading = signal(false);
  readonly correspondences = signal<Correspondence[]>([]);
  readonly officials = signal<Official[]>([]);
  readonly selectedIds = signal<number[]>([]);
  readonly page = signal(0);
  readonly size = signal(10);
  readonly total = signal(0);
  readonly isSearchMode = signal(false);

  filters = {
    filterRadicado: signal(''),
    filterRemitente: signal(''),
    filterDependency: signal(''),
    filterDateFrom: signal(''),
    filterDateTo: signal(''),

    setRadicado(value: string) { this.filterRadicado.set(value); },
    setRemitente(value: string) { this.filterRemitente.set(value); },
    setDependency(value: string) { this.filterDependency.set(value); },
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
    // TODO: conectar búsqueda con filtros al facade
    this.isSearchMode.set(true);
    await this.load();
  }

  clearFilters(): void {
    this.filters.setRadicado('');
    this.filters.setRemitente('');
    this.filters.setDependency('');
    this.filters.setDateFrom('');
    this.filters.setDateTo('');
    this.isSearchMode.set(false);
    this.load();
  }

  exportExcel(): void {
    // TODO: implementar exportación
  }

  async loadOfficials(dependencyId: number): Promise<void> {
    const result = await this.facade.getOfficials(dependencyId);

    if (result.ok) {
      this.officials.set(result.value);
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
  }

  async assign(correspondenceIds: number[], officialId: number, observation: string): Promise<void> {
    const result = await this.facade.assign(correspondenceIds, officialId, observation);

    if (result.ok) {
      this.selectedIds.set([]);
      this.notificationService.show({ type: 'success', message: 'Correspondencias asignadas correctamente' });
      await this.load();
    } else {
      this.notificationService.show({ type: 'error', message: 'Error al asignar la correspondencia', detail: result.error.message });
    }
  }

  changePage(pageIndex: number, pageSize: number): void {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    this.load();
  }
}
