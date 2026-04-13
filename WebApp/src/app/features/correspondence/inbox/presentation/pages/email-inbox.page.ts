import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  OnInit,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { INBOX_PROVIDERS } from '../../application/inbox.providers';
import { EmailInboxViewModel } from '../../application/view-models/email-inbox.viewmodel';
import { Email } from '../../domain/entities/email.entity';
import { TableConfig } from 'app/shared/domain/table-config';
import { AppDataTableComponent } from 'app/shared/ui/components/data-table/data-table.component';
import { EmailDetailModalComponent } from '../components/email-detail-modal/email-detail-modal.component';

@Component({
  standalone: true,
  selector: 'app-email-inbox',
  templateUrl: './email-inbox.page.html',
  styleUrl: './email-inbox.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppDataTableComponent, DatePipe],
  providers: [INBOX_PROVIDERS],
})
export class EmailInboxPage implements OnInit {
  private readonly injector  = inject(Injector);
  private readonly matDialog = inject(MatDialog);

  protected readonly vm = inject(EmailInboxViewModel);

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used here as the only viable bridge. See handbook §4.4.
  readonly tableConfig: TableConfig<Email> = {
    columns: [
      {
        key:        'receivedDateTime',
        label:      'Fecha y hora',
        type:       'date',
        dateFormat: 'dd/MM/yyyy HH:mm',
      },
      { key: 'fromName', label: 'Remitente' },
      { key: 'subject',  label: 'Asunto' },
      {
        key:      'hasAttachments',
        label:    'Adjuntos',
        valueMap: { true: 'Sí', false: 'No' },
      },
    ],
    actions:       [],
    headerActions: [
      {
        label:   'Marcar como leídos',
        icon:    '✉️',
        type:    'primary',
        handler: () => this.vm.markSelectedAsRead(),
        visible: () => this.vm.selectedIds().size > 0,
      },
      {
        label:   'Exportar Excel',
        icon:    'assets/svg/excel.svg',
        type:    'success',
        handler: () => this.vm.exportExcel(),
      },
    ],
    showCheckbox: true,
    showExpand:   false,
  };

  ngOnInit(): void {
    this.vm.loadEmails();
  }

  toggleFilters(): void {
    this.vm.showFilters.update((v) => !v);
  }

  onStartDateChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.vm.startDate.set(value ? new Date(value) : null);
  }

  onEndDateChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.vm.endDate.set(value ? new Date(value) : null);
  }

  onSelectionChange(ids: number[]): void {
    // DataTableComponent types ids as number[] but emits the actual item.id values.
    // Email IDs are strings (Exchange GUIDs), so we cast safely.
    const stringIds = ids as unknown as string[];
    if (stringIds.length === this.vm.emails().length && stringIds.length > 0) {
      this.vm.selectAll(stringIds);
    } else if (stringIds.length === 0) {
      this.vm.clearSelection();
    } else {
      this.vm.selectedIds.set(new Set(stringIds));
    }
  }

  async onRowClick(email: Email): Promise<void> {
    const dialogRef = this.matDialog.open(EmailDetailModalComponent, {
      data:         email,
      injector:     this.injector,
      width:        '90vw',
      maxWidth:     '800px',
      maxHeight:    '85vh',
      panelClass:   'custom-dialog',
      disableClose: false,
    });

    const result = await firstValueFrom(dialogRef.afterClosed());
    if (result?.markedAsRead && result?.id) {
      this.vm.removeFromList(result.id);
    }
  }
}
