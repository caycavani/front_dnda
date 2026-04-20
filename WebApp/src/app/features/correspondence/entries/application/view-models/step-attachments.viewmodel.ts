import { inject, Injectable, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { ALLOWED_MIME_TYPES, MAX_SIZE_MB } from '../../domain/constants/attachment.constants';
import { Attachment } from '../../domain/entities/attachment';
import { AttachmentType } from '../../domain/entities/attachment-type';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceDetail } from '../../domain/entities/correspondence-detail';
import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';
import { PhysicalDocument } from '../../domain/entities/physical-document';
import { CorrespondenceFacade } from '../facades/correspondence.facade';

@Injectable()
export class StepAttachmentsViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly fb = inject(FormBuilder);
  private readonly notificationService = inject(NotificationService);

  physicalDocuments = signal<PhysicalDocument[]>([]);
  loading = signal(false);
  attachments = signal<{ attachment: Attachment; classification: string; deletable: boolean }[]>([]);
  rejectedFile = signal<{ name: string; reason: 'size' | 'mime' } | null>(null);

  form = this.fb.nonNullable.group({
    observations: ['', [Validators.maxLength(1000), Validators.pattern(/^(?!\s*$).+/)]],
  });

  attachmentTypes = signal<AttachmentType[]>([]);
  loadingAttachmentTypes = signal(false);

  async loadAttachmentTypes(processTypeId: number): Promise<void> {
    this.attachmentTypes.set([]);
    this.loadingAttachmentTypes.set(true);

    try {
      const result = await this.facade.getAttachmentTypesByProcessType(processTypeId);
      this.attachmentTypes.set(result);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.attachmentTypes.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loadingAttachmentTypes.set(false);
    }
  }

  addPhysicalDocument(doc: PhysicalDocument): void {
    this.physicalDocuments.update((docs) => [...docs, doc]);
  }

  removePhysicalDocument(index: number): void {
    this.physicalDocuments.update((docs) => docs.filter((_, i) => i !== index));
  }

  addFile(file: File, folios: number): void {
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      this.notificationService.show({
        type: 'warning',
        message: 'features.correspondence.attachments.invalidMime',
        detail: file.name,
      });
      return;
    }

    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > MAX_SIZE_MB) {
      this.notificationService.show({
        type: 'warning',
        message: 'features.correspondence.attachments.invalidSize',
        detail: file.name,
      });
      return;
    }

    this.attachments.update((list) => [
      ...list,
      { attachment: new Attachment(file, folios), classification: '—', deletable: true },
    ]);
  }

  patchFromDetail(detail: CorrespondenceDetail): void {
    this.attachments.set(
      detail.attachments.map((d) => ({
        attachment: new Attachment(
          undefined,
          undefined,
          d.documentType,
          d.contentType,
          d.documentName,
          d.size,
          d.url,
        ),
        classification: d.documentType ?? '',
        deletable: true,
      })),
    );

    this.physicalDocuments.set(
      detail.physicalDocuments.map((d) => new PhysicalDocument(d.type, d.quantity, d.description)),
    );

    this.form.patchValue({ observations: detail.observations ?? '' });
  }

  mapInMBSizeFile(size: number): string {
    const sizeInMB = (size / (1024 * 1024)).toFixed(2) + ' MB';
    return sizeInMB;
  }

  addAttachment(attachment: Attachment, classification: string): void {
    this.attachments.update((list) => [...list, { attachment, classification, deletable: true }]);
  }

  addEmlAttachment(file: File): void {
    this.attachments.update((list) => [
      { attachment: new Attachment(file, 1), classification: 'EML', deletable: false },
      ...list,
    ]);
  }

  removeFile(index: number): void {
    this.attachments.update((list) => list.filter((item, i) => i !== index || !item.deletable));
  }

  isValid(): boolean {
    return true;
  }

  getAttachments(): Attachment[] {
    return this.attachments().map((a) => a.attachment);
  }

  getPhysicalDocuments(): PhysicalDocument[] {
    return this.physicalDocuments();
  }

  getObservations(): string {
    return this.form.getRawValue().observations;
  }

  async submit(request: CorrespondenceRequest): Promise<Correspondence> {
    this.loading.set(true);
    try {
      return await this.facade.createCorrespondenceEntry(request);
    } finally {
      this.loading.set(false);
    }
  }

  async update(id: number, request: CorrespondenceRequest): Promise<void> {
    this.loading.set(true);
    try {
      await this.facade.update(id, request);
    } finally {
      this.loading.set(false);
    }
  }
}
