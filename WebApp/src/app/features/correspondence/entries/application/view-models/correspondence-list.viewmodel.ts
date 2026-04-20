import { inject, Injectable, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';
import { ZebraPrinterSelectDialogComponent } from '../../presentation/components/zebra-printer-select-dialog/zebra-printer-select-dialog.component';

@Injectable()
export class CorrespondenceListViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly notificationService = inject(NotificationService);
  private readonly matDialog = inject(MatDialog);
  readonly isSearchMode = signal(false);

  correspondences = signal<Correspondence[]>([]);
  page = signal(0);
  size = signal(10);
  total = signal(0);
  loading = signal(false);
  printerStatus = signal<'detecting' | 'ready' | 'unavailable'>('detecting');
  error = signal<string | null>(null);

  filters = {
    filterValue: signal(''),
    filterField: signal<CorrespondenceFilterField | ''>(''),

    setValue(value: string) {
      this.filterValue.set(value);
    },

    setField(value: CorrespondenceFilterField | '') {
      this.filterField.set(value);
    },
  };

  async initPrinter(): Promise<void> {
    this.printerStatus.set('detecting');
    this.error.set(null);
    try {
      const device = await this.facade.getDefaultPrinter();
      this.printerStatus.set(device ? 'ready' : 'unavailable');
    } catch (error: unknown) {
      console.error('[CorrespondenceListViewModel] initPrinter failed:', error);
      this.printerStatus.set('unavailable');
    }
  }

  async load(): Promise<void> {
    this.loading.set(true);
    this.isSearchMode.set(false);
    try {
      const result = await this.facade.getAll(this.page(), this.size());

      if (!result) {
        this.correspondences.set([]);
        this.total.set(0);
        this.notificationService.show({
          type: 'info',
          message: 'features.correspondence.load.empty',
        });
        return;
      }

      this.correspondences.set(result.items);
      this.total.set(result.total);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.load.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  addToList(item: Correspondence): void {
    this.correspondences.update((current) => {
      const updated = [item, ...current];

      if (updated.length > this.size()) {
        updated.pop();
      }

      return updated;
    });
    this.total.update((t) => t + 1);
  }

  changePage(pageIndex: number, pageSize: number): void {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    this.load();
  }

  async search(): Promise<void> {
    const filterValue = this.filters.filterValue();
    const filterField = this.filters.filterField();

    if (!filterValue || filterField === '') {
      await this.load();
      return;
    }

    this.isSearchMode.set(true);
    this.loading.set(true);

    try {
      const result = await this.facade.searchMailbox(filterField, filterValue);
      this.correspondences.set(result);
      this.total.set(result.length);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.list.search.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  updateFilter(value: string): void {
    this.filters.setValue(value);
  }

  exportExcel(): void {
    this.notificationService.show({
      type: 'success',
      message: 'correspondence.export.success',
    });
  }

  setFilterFieldEvent(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as CorrespondenceFilterField);
  }

  getStatePercentage(stateInDays: string): number {
    if (!stateInDays) return 0;

    const [used, total] = stateInDays.split('/').map(Number);
    if (!total) return 0;

    return Number(Math.min((used / total) * 100, 100).toFixed(2));
  }

  getStateClass(stateInDays: string): string {
    const p = this.getStatePercentage(stateInDays);

    if (p <= 40) return 'state-green';
    if (p <= 80) return 'state-yellow';
    return 'state-red';
  }

  async update(id: number, correspondeceUpdate: CorrespondenceRequest): Promise<void> {
    console.log(correspondeceUpdate);
    try {
      await this.facade.update(id, correspondeceUpdate);
      await this.load();
    } catch {}
  }

  async remove(id: number): Promise<void> {
    try {
      await this.facade.delete(id);
      await this.load();
    } catch {}
  }

  async printSticker(correspondence: Correspondence): Promise<void> {
    try {
      const printers = await this.facade.getZebraPrinters();

      if (printers.length === 0) {
        this.notificationService.show({
          type: 'error',
          message: 'features.correspondence.entries.printerNotFound',
        });
        return;
      }

      const dialogRef = this.matDialog.open<ZebraPrinterSelectDialogComponent, typeof printers, string>(
        ZebraPrinterSelectDialogComponent,
        { data: printers, width: '360px', disableClose: false },
      );
      const deviceUid = await firstValueFrom(dialogRef.afterClosed());
      if (!deviceUid) return;

      await this.facade.printSticker(correspondence, deviceUid);

      this.notificationService.show({
        type: 'success',
        message: 'features.correspondence.entries.printSuccess',
      });
    } catch (error: unknown) {
      console.error('[CorrespondenceListViewModel] printSticker failed:', error);
      const code = error instanceof Error ? error.message : null;
      const message = this.resolvePrintErrorMessage(code);

      this.error.set(message);
      this.notificationService.show({
        type: 'error',
        message,
        detail:
          message === 'features.correspondence.entries.printError'
            ? extractHttpError(error)
            : undefined,
      });
    }
  }

  private resolvePrintErrorMessage(code: string | null): string {
    if (code === 'ZEBRA_PRINTER_NOT_FOUND' || code === 'ZEBRA_BROWSER_PRINT_UNAVAILABLE') {
      return 'features.correspondence.entries.printerNotFound';
    }
    return 'features.correspondence.entries.printError';
  }
}
