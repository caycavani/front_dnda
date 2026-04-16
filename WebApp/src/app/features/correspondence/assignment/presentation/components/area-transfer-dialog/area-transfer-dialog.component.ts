import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Official } from 'app/features/correspondence/_shared/domain/entities/official';
import { AssignmentViewModel } from '../../../application/view-models/assignment.viewmodel';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';

export interface AreaTransferDialogData {
  correspondenceIds: number[];
  officials: Official[];
  fromDependencyId: number;
  toDependencyId: number;
}

@Component({
  selector: 'app-area-transfer-dialog',
  standalone: true,
  imports: [MatDialogModule, ReactiveFormsModule, FormErrorPipe],
  templateUrl: './area-transfer-dialog.component.html',
  styleUrl: './area-transfer-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AreaTransferDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<AreaTransferDialogComponent>);
  private readonly vm = inject(AssignmentViewModel);
  protected readonly data = inject<AreaTransferDialogData>(MAT_DIALOG_DATA);

  protected readonly submitting = signal(false);

  protected readonly form = new FormGroup({
    toUserId: new FormControl<number | null>(null, Validators.required),
    comments: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(100),
    ]),
  });

  async confirm(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.submitting.set(true);
    this.form.disable();
    this.dialogRef.disableClose = true;

    try {
      await this.vm.transfer(
        this.data.correspondenceIds,
        this.form.controls.toUserId.value!,
        this.form.controls.comments.value!.trim(),
        this.data.fromDependencyId,
        this.data.toDependencyId,
      );
      this.dialogRef.close();
    } catch {
      this.submitting.set(false);
      this.form.enable();
      this.dialogRef.disableClose = false;
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
