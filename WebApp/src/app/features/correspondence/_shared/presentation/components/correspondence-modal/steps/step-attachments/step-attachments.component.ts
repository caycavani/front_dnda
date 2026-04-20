import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  input,
  Injector,
  signal,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { StepAttachmentsViewModel } from 'app/features/correspondence/entries/application/view-models/step-attachments.viewmodel';
import { PhysicalDocument } from 'app/features/correspondence/entries/domain/entities/physical-document';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';
import { firstValueFrom } from 'rxjs';
import {
  AttachmentDialogComponent,
  AttachmentDialogResult,
} from './attachment-dialog/attachment-dialog.component';
import { Attachment } from 'app/features/correspondence/entries/domain/entities/attachment';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { StepRequestViewModel } from 'app/features/correspondence/entries/application/view-models/step-request.viewmodel';

@Component({
  standalone: true,
  selector: 'app-step-attachments',
  templateUrl: './step-attachments.component.html',
  styleUrl: './step-attachments.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    DecimalPipe,
    FormErrorPipe,
  ],
})
export class StepAttachmentsComponent {
  readonly vm = inject(StepAttachmentsViewModel);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly matDialog = inject(MatDialog);
  private readonly injector = inject(Injector);
  private readonly notificationService = inject(NotificationService);
  private readonly stepRequestVm = inject(StepRequestViewModel);

  viewMode = input<boolean>(false);

  adding = signal(false);
  showPhysicalDialog = signal(false);

  displayedColumns = ['name', 'size', 'actions'];

  async onFileSelected(event: Event): Promise<void> {
    const file = this.extractFile(event);
    if (!file) return;

    await this.processFile(file);
    this.clearInput(event);
  }

  private extractFile(event: Event): File | null {
    return (event.target as HTMLInputElement).files?.[0] ?? null;
  }

  private async processFile(file: File): Promise<void> {
    this.adding.set(true);
    this.cdr.markForCheck();

    await this.readFile(file);
    await this.delay(2000);

    this.vm.addFile(file, 1);
    this.adding.set(false);
    this.cdr.markForCheck();
  }

  private readFile(file: File): Promise<void> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve();
      reader.readAsArrayBuffer(file);
    });
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private clearInput(event: Event): void {
    (event.target as HTMLInputElement).value = '';
  }

  async openPhysicalDocumentDialog(): Promise<void> {
    const raw = this.stepRequestVm.form.controls.classificationType.value;
    const processTypeId = raw ? Number(raw) : null;

    console.log('processTypeId que se pasa al dialog:', processTypeId);
    const dialogRef = this.matDialog.open(AttachmentDialogComponent, {
      width: '90vw',
      maxWidth: '700px',
      maxHeight: '85vh',
      panelClass: 'custom-dialog',
      disableClose: true,
      injector: this.injector,
      data: { processTypeId },
    });

    const result: AttachmentDialogResult | null = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;

    // Archivos digitales — guardamos con clasificación
    result.attachments.forEach((attachment, i) => {
      const classification = result.attachmentClassifications[i] ?? '—';
      this.vm.addAttachment(attachment, classification);
    });

    // Documentos físicos
    result.physicalDocuments.forEach((doc) => {
      this.vm.addPhysicalDocument(doc);
    });
  }

  mapInMBSizeFile(size: string) {
    if (!size) return '—';

    const numeric = Number(size);

    if (isNaN(numeric)) return size;

    return this.vm.mapInMBSizeFile(numeric);
  }

  viewFile(attachment: Attachment) {
    if (attachment.file) {
      const url = URL.createObjectURL(attachment.file);
      window.open(url, '_blank');

      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }

    if (attachment.url) {
      window.open(attachment.url, '_blank');
      return;
    }

    this.notificationService.show({
      type: 'warning',
      message: 'correspondence.attachments.notAvailable',
      detail: `No fue posible abrir el archivo: ${attachment.url}`,
    });
  }

  onPhysicalDocumentSaved(doc: PhysicalDocument): void {
    this.vm.addPhysicalDocument(doc);
    this.showPhysicalDialog.set(false);
  }
}
