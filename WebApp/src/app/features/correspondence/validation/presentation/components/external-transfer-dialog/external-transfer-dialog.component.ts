import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ValidationViewModel } from '../../../application/view-models/validation.viewmodel';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';

export interface ExternalTransferDialogData {
  correspondenceId: number;
  fromDependencyId: number;
}

@Component({
  selector: 'app-external-transfer-dialog',
  standalone: true,
  imports: [MatDialogModule, ReactiveFormsModule, FormErrorPipe],
  templateUrl: './external-transfer-dialog.component.html',
  styleUrl: './external-transfer-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExternalTransferDialogComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<ExternalTransferDialogComponent>);
  protected readonly vm = inject(ValidationViewModel);
  protected readonly data = inject<ExternalTransferDialogData>(MAT_DIALOG_DATA);

  protected readonly submitting = signal(false);
  protected readonly loadingOfficials = signal(false);

  protected readonly form = new FormGroup({
    toDependencyId: new FormControl<number | null>(null, Validators.required),
    toUserId: new FormControl<number | null>(null, Validators.required),
    comments: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(100),
    ]),
  });

  async ngOnInit(): Promise<void> {
    await this.vm.loadDependencies();
  }

  async onDependencyChange(event: Event): Promise<void> {
    const depId = Number((event.target as HTMLSelectElement).value);
    if (!depId) return;

    this.form.controls.toUserId.reset(null);
    this.loadingOfficials.set(true);
    await this.vm.loadOfficials(depId);
    this.loadingOfficials.set(false);
  }

  get availableDependencies() {
    return this.vm.dependencies().filter((d) => d.id !== this.data.fromDependencyId);
  }

  async confirm(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.submitting.set(true);
    this.form.disable();
    this.dialogRef.disableClose = true;

    try {
      await this.vm.externalDispatch(
        this.data.correspondenceId,
        this.form.controls.toUserId.value!,
        this.form.controls.comments.value!.trim(),
        this.data.fromDependencyId,
        this.form.controls.toDependencyId.value!,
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
