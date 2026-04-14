import { inject, Injectable, signal } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Email } from '../../domain/entities/email.entity';
import { EmailInboxFacade } from '../facades/email-inbox.facade';

@Injectable()
export class EmailInboxViewModel {
  private readonly facade              = inject(EmailInboxFacade);
  private readonly notificationService = inject(NotificationService);

  emails         = signal<Email[]>([]);
  loading        = signal<boolean>(false);
  totalElements  = signal<number>(0);
  pageNumber     = signal<number>(0);
  pageSize       = signal<number>(10);
  selectedIds    = signal<Set<string>>(new Set());

  showFilters = signal<boolean>(false);
  startDate   = signal<Date | null>(null);
  endDate     = signal<Date | null>(null);

  async loadEmails(): Promise<void> {
    this.loading.set(true);
    try {
      const result = await this.facade.getUnreadEmails({
        startDate:  this.startDate(),
        endDate:    this.endDate(),
        pageNumber: this.pageNumber(),
        pageSize:   this.pageSize(),
      });
      this.emails.set(result.items);
      this.totalElements.set(result.total);
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'features.correspondence.inbox.loadError',
        detail:  extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  onPageChange(event: PageEvent): void {
    this.pageNumber.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.loadEmails();
  }

  toggleSelected(id: string): void {
    this.selectedIds.update((current) => {
      const next = new Set(current);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  selectAll(ids: string[]): void {
    this.selectedIds.set(new Set(ids));
  }

  clearSelection(): void {
    this.selectedIds.set(new Set());
  }

  async markSelectedAsRead(): Promise<void> {
    const ids = [...this.selectedIds()];
    if (ids.length === 0) return;

    let successCount = 0;
    let failCount    = 0;

    for (const id of ids) {
      try {
        const marked = await this.facade.markAsRead(id);
        if (marked) {
          this.removeFromList(id);
          successCount++;
        } else {
          failCount++;
        }
      } catch {
        failCount++;
      }
    }

    this.clearSelection();

    if (successCount > 0 && failCount === 0) {
      this.notificationService.show({
        type:    'success',
        message: 'features.correspondence.inbox.markReadSuccess',
      });
    } else if (failCount > 0 && successCount === 0) {
      this.notificationService.show({
        type:    'error',
        message: 'features.correspondence.inbox.markReadError',
      });
    } else if (failCount > 0 && successCount > 0) {
      this.notificationService.show({
        type:    'warning',
        message: 'features.correspondence.inbox.markReadPartialError',
      });
    }
  }

  removeFromList(id: string): void {
    this.emails.update((list) => list.filter((e) => e.id !== id));
    this.totalElements.update((t) => Math.max(0, t - 1));
  }

  applyFilters(): void {
    this.pageNumber.set(0);
    this.loadEmails();
  }

  clearFilters(): void {
    this.startDate.set(null);
    this.endDate.set(null);
    this.pageNumber.set(0);
    this.loadEmails();
  }

  exportExcel(): void {
    this.notificationService.show({
      type:    'info',
      message: 'correspondence.export.success',
    });
  }
}
