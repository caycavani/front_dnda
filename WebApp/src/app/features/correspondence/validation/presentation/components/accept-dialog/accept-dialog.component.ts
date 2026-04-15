import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';
import { AcceptDialogViewModel } from '../../../application/view-models/accept-dialog.viewmodel';

export interface AcceptDialogData {
  /** IDs de las correspondencias a aceptar. */
  correspondenceIds: number[];
  /** Funcionarios cargados por el Page antes de abrir el modal. */
  users: import('../../../domain/entities/user-summary').UserSummary[];
  /**
   * Callback provisto por el Page. El modal permanece bloqueado
   * mientras esta promesa no se resuelva.
   */
  onConfirm: (userId: number, description: string) => Promise<void>;
}

@Component({
  selector: 'app-accept-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, FormErrorPipe],
  templateUrl: './accept-dialog.component.html',
  styleUrl: './accept-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [AcceptDialogViewModel],
})
export class AcceptDialogComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<AcceptDialogComponent>);
  private readonly data: AcceptDialogData = inject(MAT_DIALOG_DATA);

  protected readonly vm = inject(AcceptDialogViewModel);

  ngOnInit(): void {
    this.vm.initialize(this.data.users, this.data.correspondenceIds);
  }

  async confirm(): Promise<void> {
    const result = this.vm.buildResult();
    if (!result) {
      return;
    }

    this.vm.lock();
    this.dialogRef.disableClose = true;

    try {
      await this.data.onConfirm(result.userId, result.description);
    } finally {
      this.vm.unlock();
      this.dialogRef.disableClose = false;
      this.dialogRef.close();
    }
  }

  cancel(): void {
    if (this.vm.submitting()) {
      return;
    }
    this.dialogRef.close();
  }
}
