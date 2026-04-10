import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';

@Component({
  selector: 'app-reject-reason-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, ReactiveFormsModule, FormErrorPipe],
  templateUrl: './reject-reason-dialog.component.html',
  styleUrl: './reject-reason-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RejectReasonDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<RejectReasonDialogComponent>);

  protected readonly reason = new FormControl('', [
    Validators.required,
    Validators.minLength(10),
  ]);

  confirm(): void {
    this.reason.markAsTouched();
    if (this.reason.invalid) return;
    this.dialogRef.close(this.reason.value!.trim());
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
