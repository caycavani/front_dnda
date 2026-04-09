import { Injectable, inject, signal } from '@angular/core';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { MyMailboxFacade } from '../facades/my-mailbox.facade';

@Injectable()
export class MyMailboxViewModel {
  private readonly facade = inject(MyMailboxFacade);
  private readonly notificationService = inject(NotificationService);

  readonly loading = signal(false);
  readonly correspondences = signal<Correspondence[]>([]);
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

  async giveOutput(correspondenceIds: number[], observations: string): Promise<void> {
    const result = await this.facade.giveOutput(correspondenceIds, observations);

    if (result.ok) {
      this.correspondences.update((items) =>
        items.filter((c) => !correspondenceIds.includes(c.id!)),
      );
      this.selectedIds.set([]);
      this.notificationService.show({ type: 'success', message: 'Salida registrada correctamente' });
    } else {
      this.notificationService.show({ type: 'error', message: result.error.message });
    }
  }

  async transfer(correspondenceId: number): Promise<void> {
    // TODO: ampliar cuando se defina el flujo completo de transferencia
    const result = await this.facade.transfer(correspondenceId);

    if (result.ok) {
      this.correspondences.update((items) => items.filter((c) => c.id !== correspondenceId));
      this.notificationService.show({ type: 'success', message: 'Correspondencia transferida' });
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
