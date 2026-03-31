import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { PhysicalDocument } from 'app/features/correspondence/entries/domain/entities/physical-document';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';

@Component({
  selector: 'app-physical-document-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, FormErrorPipe],
  templateUrl: './attachment-dialog.component.html',
  styleUrl: './attachment-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttachmentDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<AttachmentDialogComponent>);
  private readonly fb = inject(FormBuilder);

  readonly documentTypes = ['USB', 'CD/DVD', 'Carpeta', 'Libro', 'Hojas sueltas', 'Otro'];
  mode: 'digital' | 'physical' = 'digital';

  form = this.fb.nonNullable.group({
    type: ['', Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
  });

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { type, quantity, description } = this.form.getRawValue();
    this.dialogRef.close(new PhysicalDocument(type, quantity, description));
  }

  onCancel(): void {
    this.dialogRef.close(null);
  }
}
