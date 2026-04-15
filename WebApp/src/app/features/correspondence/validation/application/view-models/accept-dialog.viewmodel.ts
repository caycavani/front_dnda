import { Injectable, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { UserSummary } from '../../domain/entities/user-summary';

@Injectable()
export class AcceptDialogViewModel {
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

  /** true mientras se ejecutan las peticiones HTTP */
  readonly submitting = signal(false);

  users = signal<UserSummary[]>([]);
  correspondenceIds: number[] = [];

  get controls() {
    return this.form.controls;
  }

  get isBulk(): boolean {
    return this.correspondenceIds.length > 1;
  }

  get count(): number {
    return this.correspondenceIds.length;
  }

  initialize(users: UserSummary[], correspondenceIds: number[]): void {
    this.users.set(users);
    this.correspondenceIds = correspondenceIds;
  }

  /**
   * Valida el formulario y devuelve los valores confirmados.
   * Retorna null si el formulario es inválido.
   */
  buildResult(): { userId: number; description: string } | null {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.users().length === 0) {
      return null;
    }

    return {
      userId: Number(this.controls.userId.value),
      description: this.controls.description.value!.trim(),
    };
  }

  lock(): void {
    this.submitting.set(true);
    this.form.disable();
  }

  unlock(): void {
    this.submitting.set(false);
    this.form.enable();
  }
}
