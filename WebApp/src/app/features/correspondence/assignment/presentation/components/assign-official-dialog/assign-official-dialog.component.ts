import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { Official } from '../../../domain/entities/official';

export interface AssignDialogData {
  officials: Official[];
}

@Component({
  selector: 'app-assign-official-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatRadioModule, FormsModule],
  templateUrl: './assign-official-dialog.component.html',
  styleUrl: './assign-official-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssignOfficialDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<AssignOfficialDialogComponent>);
  protected readonly data = inject<AssignDialogData>(MAT_DIALOG_DATA);

  protected readonly selectedOfficialId = signal<number | null>(null);

  confirm(): void {
    const id = this.selectedOfficialId();
    if (id === null) return;
    this.dialogRef.close(id);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
