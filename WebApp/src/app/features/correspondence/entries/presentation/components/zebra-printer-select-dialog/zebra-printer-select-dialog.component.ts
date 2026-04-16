import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { ZebraDevice } from '../../../domain/repositories/zebra-printer.repository';

@Component({
  standalone: true,
  selector: 'app-zebra-printer-select-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatDialogModule, MatButtonModule, MatRadioModule],
  templateUrl: './zebra-printer-select-dialog.component.html',
})
export class ZebraPrinterSelectDialogComponent {
  protected readonly printers = inject<ZebraDevice[]>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<ZebraPrinterSelectDialogComponent, string>);

  protected readonly selectedUid = signal<string>(
    this.printers.length > 0 ? this.printers[0].uid : '',
  );

  protected confirm(): void {
    this.dialogRef.close(this.selectedUid());
  }
}
