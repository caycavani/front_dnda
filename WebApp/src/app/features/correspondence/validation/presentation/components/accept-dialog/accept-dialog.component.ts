import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';
import { UserSummary } from '../../../domain/entities/user-summary';

export interface AcceptDialogData {
  /** IDs de las correspondencias a aceptar. */
  correspondenceIds: number[];
  /** Funcionarios cargados por el Page antes de abrir el modal. */
  users: UserSummary[];
  /**
   * Callback provisto por el Page para ejecutar el proceso de aceptación.
   * El modal permanece bloqueado mientras esta promesa no se resuelva.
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
})
export class AcceptDialogComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<AcceptDialogComponent>);
  private readonly data: AcceptDialogData = inject(MAT_DIALOG_DATA);

  /** true mientras se están enviando las peticiones HTTP */
  readonly submitting = signal(false);

  users: UserSummary[] = [];

  get isBulk(): boolean {
    return this.data.correspondenceIds.length > 1;
  }

  get count(): number {
    return this.data.correspondenceIds.length;
  }

  readonly form = new FormGroup({
    userId: new FormControl<number | ''>(
      '',
      [Validators.required],
    ),
    description: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(100),
    ]),
  });

  get controls() {
    return this.form.controls;
  }

  ngOnInit(): void {
    this.users = this.data.users;
  }

  async confirm(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.users.length === 0) {
      return;
    }

    const userId = Number(this.controls.userId.value);
    const description = this.controls.description.value!.trim();

    this.lockModal();

    try {
      await this.data.onConfirm(userId, description);
    } finally {
      this.unlockAndClose();
    }
  }

  cancel(): void {
    if (this.submitting()) {
      return;
    }
    this.dialogRef.close();
  }

  private lockModal(): void {
    this.submitting.set(true);
    this.dialogRef.disableClose = true;
    this.form.disable();
  }

  private unlockAndClose(): void {
    this.submitting.set(false);
    this.dialogRef.disableClose = false;
    this.dialogRef.close();
  }
}
