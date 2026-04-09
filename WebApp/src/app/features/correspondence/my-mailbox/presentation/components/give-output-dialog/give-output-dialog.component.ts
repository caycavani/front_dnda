import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

export interface GiveOutputDialogData {
  count: number;
}

@Component({
  selector: 'app-give-output-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule, FormsModule],
  templateUrl: './give-output-dialog.component.html',
  styleUrl: './give-output-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GiveOutputDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<GiveOutputDialogComponent>);
  protected readonly data = inject<GiveOutputDialogData>(MAT_DIALOG_DATA);

  protected readonly observations = signal('');

  confirm(): void {
    const value = this.observations().trim();
    if (!value) return;
    this.dialogRef.close(value);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
