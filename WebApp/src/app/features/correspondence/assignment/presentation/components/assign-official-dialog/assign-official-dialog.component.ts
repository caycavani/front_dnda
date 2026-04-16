import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';

export interface AssignDialogData {
  correspondenceIds: number[];
  officials: Official[];
}

export interface AssignDialogResult {
  officialId: number;
  observation: string;
}

@Component({
  selector: 'app-assign-official-dialog',
  standalone: true,
  imports: [MatDialogModule, ReactiveFormsModule],
  templateUrl: './assign-official-dialog.component.html',
  styleUrl: './assign-official-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssignOfficialDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<AssignOfficialDialogComponent>);
  protected readonly data = inject<AssignDialogData>(MAT_DIALOG_DATA);

  protected readonly form = new FormGroup({
    officialId: new FormControl<number | null>(null, Validators.required),
    observation: new FormControl(''),
  });

  protected get selectedOfficial(): Official | undefined {
    const id = this.form.controls.officialId.value;
    return this.data.officials.find((o) => o.id === id);
  }

  confirm(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.dialogRef.close({
      officialId: this.form.controls.officialId.value!,
      observation: this.form.controls.observation.value ?? '',
    } as AssignDialogResult);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
