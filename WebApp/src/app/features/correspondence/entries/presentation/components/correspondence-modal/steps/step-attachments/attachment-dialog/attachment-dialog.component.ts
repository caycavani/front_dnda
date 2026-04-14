import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  inject,
  OnInit,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Attachment } from 'app/features/correspondence/entries/domain/entities/attachment';
import { PhysicalDocument } from 'app/features/correspondence/entries/domain/entities/physical-document';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';
import {
  ALLOWED_EXTENSIONS,
  ALLOWED_MIME_TYPES,
  MAX_SIZE_MB,
} from '../../../../../../domain/constants/attachment.constants';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { StepAttachmentsViewModel } from 'app/features/correspondence/entries/application/view-models/step-attachments.viewmodel';

export interface AttachmentDialogResult {
  attachments: Attachment[];
  attachmentClassifications: string[];
  physicalDocuments: PhysicalDocument[];
}

@Component({
  selector: 'app-physical-document-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, FormErrorPipe, DecimalPipe],
  templateUrl: './attachment-dialog.component.html',
  styleUrl: './attachment-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class AttachmentDialogComponent implements OnInit {
  // ── Injectables ────────────────────────────────────────────────
  private readonly dialogRef = inject(MatDialogRef<AttachmentDialogComponent>);
  private readonly fb = inject(FormBuilder);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly notificationService = inject(NotificationService);
  private readonly data = inject(MAT_DIALOG_DATA);

  readonly vm = inject(StepAttachmentsViewModel);

  // ── Constantes ─────────────────────────────────────────────────
  readonly allowedExtensions = ALLOWED_EXTENSIONS;
  readonly maxSizeMB = MAX_SIZE_MB;

  // ── Estado UI ──────────────────────────────────────────────────
  mode: 'digital' | 'physical' = 'digital';

  readonly fileLoading = signal(false);
  readonly fileLoadingName = signal('');
  readonly fileLoadingProgress = signal(0);
  readonly fileError = signal<string | null>(null);

  readonly pendingAttachments = signal<{ attachment: Attachment; classification: string }[]>([]);
  readonly pendingPhysicalDocs = signal<PhysicalDocument[]>([]);

  // ── Estado derivado ────────────────────────────────────────────
  readonly hasItems = computed(
    () => this.pendingAttachments().length > 0 || this.pendingPhysicalDocs().length > 0,
  );

  // ── Formulario ─────────────────────────────────────────────────
  readonly sharedForm = this.fb.nonNullable.group({
    type: ['', Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    description: [''],
  });

  get typeControl() {
    return this.sharedForm.controls.type;
  }

  // ── Ciclo de vida ──────────────────────────────────────────────
  ngOnInit(): void {
    void this.vm.loadAttachmentTypes(this.data.processTypeId);
  }

  // ── Archivo digital ────────────────────────────────────────────
  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      this.notificationService.show({
        type: 'warning',
        message: 'features.correspondence.attachments.invalidMime',
        detail: `El archivo con nombre: ${file.name}, no cumple con los tipos de extensión permitido: ${ALLOWED_EXTENSIONS}`,
        duration: 6000,
      });
      return;
    }

    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > MAX_SIZE_MB) {
      this.notificationService.show({
        type: 'warning',
        message: 'features.correspondence.attachments.invalidSize',
        detail: `El archivo "${file.name}" supera el límite de ${MAX_SIZE_MB}MB (${sizeInMB.toFixed(1)}MB).`,
      });
      return;
    }

    if (this.sharedForm.controls.type.invalid) {
      this.sharedForm.markAllAsTouched();
      this.fileError.set('Selecciona el tipo de documento antes de adjuntar el archivo.');
      return;
    }

    this.fileError.set(null);
    this.fileLoading.set(true);
    this.fileLoadingName.set(file.name);
    this.fileLoadingProgress.set(0);
    this.cdr.detectChanges();

    await this.simulateProgress();

    const classification = this.resolveTypeName(this.sharedForm.controls.type.value);
    this.pendingAttachments.update((list) => [
      ...list,
      { attachment: new Attachment(file, 0), classification },
    ]);

    this.fileLoading.set(false);
    this.fileLoadingProgress.set(0);
  }

  onDropFile(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files?.[0];
    if (!file) return;
    const fakeInput = { files: event.dataTransfer.files } as HTMLInputElement;
    this.onFileSelected({ target: fakeInput } as unknown as Event);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  removeDigital(index: number): void {
    this.pendingAttachments.update((list) => list.filter((_, i) => i !== index));
  }

  // ── Documento físico ───────────────────────────────────────────
  addPhysicalDocument(): void {
    if (this.sharedForm.controls.type.invalid || this.sharedForm.controls.quantity.invalid) {
      this.sharedForm.markAllAsTouched();
      return;
    }

    const { type, quantity, description } = this.sharedForm.getRawValue();
    const typeName = this.resolveTypeName(type);
    this.pendingPhysicalDocs.update((docs) => [
      ...docs,
      new PhysicalDocument(typeName, quantity, description),
    ]);

    this.sharedForm.patchValue({ quantity: 1, description: '' });
  }

  removePhysical(index: number): void {
    this.pendingPhysicalDocs.update((docs) => docs.filter((_, i) => i !== index));
  }

  // ── Acciones del dialog ────────────────────────────────────────
  onAttach(): void {
    const result: AttachmentDialogResult = {
      attachments: this.pendingAttachments().map((p) => p.attachment),
      attachmentClassifications: this.pendingAttachments().map((p) => p.classification),
      physicalDocuments: this.pendingPhysicalDocs(),
    };
    this.dialogRef.close(result);
  }

  onCancel(): void {
    this.dialogRef.close(null);
  }

  // ── Utilidades ─────────────────────────────────────────────────
  formatSize(file: File): string {
    return (file.size / (1024 * 1024)).toFixed(2) + ' MB';
  }

  private resolveTypeName(typeId: string): string {
    return this.vm.attachmentTypes().find((t) => String(t.id) === String(typeId))?.name ?? typeId;
  }

  private simulateProgress(): Promise<void> {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 25 + 10;
        if (progress >= 100) {
          this.fileLoadingProgress.set(100);
          clearInterval(interval);
          setTimeout(resolve, 200);
        } else {
          this.fileLoadingProgress.set(Math.min(progress, 95));
        }
        this.cdr.markForCheck();
      }, 150);
    });
  }
}
