import { Injectable, inject, signal } from '@angular/core';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { Official } from '../../domain/entities/official';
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

  async loadOfficials(): Promise<void> {
    const result = await this.facade.getOfficials();

    if (result.ok) {
      this.officials.set(result.value);
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
  }

  async assign(correspondenceIds: number[], officialId: number): Promise<void> {
    const result = await this.facade.assign(correspondenceIds, officialId);

    if (result.ok) {
      this.correspondences.update((items) =>
        items.filter((c) => !correspondenceIds.includes(c.id!)),
      );
      this.selectedIds.set([]);
      this.notificationService.show({ type: 'success', message: 'Correspondencias asignadas correctamente' });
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
