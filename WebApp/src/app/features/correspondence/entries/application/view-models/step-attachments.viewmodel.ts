import { inject, Injectable, signal } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { Attachment } from "../../domain/entities/attachment";

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const MAX_SIZE_MB = 20;

@Injectable()
export class StepAttachmentsViewModel {
  private readonly fb = inject(FormBuilder);

  attachments = signal<Attachment[]>([]);
  rejectedFile = signal<{ name: string; reason: 'size' | 'mime' } | null>(null);

  form = this.fb.nonNullable.group({
    observations: [''],
  });

  addFile(file: File, folios: number): void {
    this.rejectedFile.set(null);

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      this.rejectedFile.set({ name: file.name, reason: 'mime' });
      return;
    }

    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > MAX_SIZE_MB) {
      this.rejectedFile.set({ name: file.name, reason: 'size' });
      return;
    }

    this.attachments.update((list) => [...list, new Attachment(file, folios)]);
  }

  removeFile(index: number): void {
    this.attachments.update((list) => list.filter((_, i) => i !== index));
  }

  isValid(): boolean {
    return true; 
  }

  getAttachments(): Attachment[] {
    return this.attachments();
  }

  getObservations(): string {
    return this.form.getRawValue().observations;
  }
}
