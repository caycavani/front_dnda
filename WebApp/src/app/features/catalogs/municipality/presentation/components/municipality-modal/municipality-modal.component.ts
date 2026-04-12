import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Departament } from '../../../../departament/domain/entities/departament.entity';
import { Municipality } from '../../../domain/entities/municipality.entity';

export interface MunicipalityModalData {
  mode:          'create' | 'edit';
  municipality?: Municipality;
  departaments:  Departament[];
}

export interface MunicipalityModalResult {
  departamentId: number;
  name:          string;
  isoCode:       string;
  state:         number;
}

@Component({
  selector: 'app-municipality-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './municipality-modal.component.html',
  styleUrl: './municipality-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MunicipalityModalComponent {
  private readonly dialogRef = inject(
    MatDialogRef<MunicipalityModalComponent, MunicipalityModalResult | null>,
  );
  private readonly data = inject<MunicipalityModalData>(MAT_DIALOG_DATA);
  private readonly fb   = inject(FormBuilder);

  readonly mode        = this.data.mode;
  readonly departaments = this.data.departaments;

  readonly form = this.fb.group({
    departamentId: [this.data.municipality?.departamentId ?? null as number | null, Validators.required],
    name:          [this.data.municipality?.name    ?? '', [Validators.required, Validators.maxLength(100)]],
    isoCode:       [this.data.municipality?.isoCode ?? '', [Validators.required, Validators.maxLength(10)]],
    state:         [this.data.municipality?.state   ?? 1,  Validators.required],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.dialogRef.close({
      departamentId: Number(raw.departamentId),
      name:          raw.name!,
      isoCode:       raw.isoCode!,
      state:         Number(raw.state),
    });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
