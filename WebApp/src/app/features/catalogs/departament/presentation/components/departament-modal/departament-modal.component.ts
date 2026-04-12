import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Country } from '../../../../country/domain/entities/country.entity';
import { Departament } from '../../../domain/entities/departament.entity';

export interface DepartamentModalData {
  mode:        'create' | 'edit';
  departament?: Departament;
  countries:   Country[];
}

export interface DepartamentModalResult {
  countryId: number;
  name:      string;
  isoCode:   string;
  state:     boolean;
}

@Component({
  selector: 'app-departament-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './departament-modal.component.html',
  styleUrl: './departament-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DepartamentModalComponent {
  private readonly dialogRef = inject(
    MatDialogRef<DepartamentModalComponent, DepartamentModalResult | null>,
  );
  private readonly data = inject<DepartamentModalData>(MAT_DIALOG_DATA);
  private readonly fb   = inject(FormBuilder);

  readonly mode      = this.data.mode;
  readonly countries = this.data.countries;

  readonly form = this.fb.group({
    countryId: [this.data.departament?.countryId ?? null as number | null, Validators.required],
    name:      [this.data.departament?.name      ?? '', [Validators.required, Validators.maxLength(100)]],
    isoCode:   [this.data.departament?.isoCode   ?? '', [Validators.required, Validators.maxLength(10)]],
    state:     [this.data.departament?.state     ?? true, Validators.required],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.dialogRef.close({
      countryId: Number(raw.countryId),
      name:      raw.name!,
      isoCode:   raw.isoCode!,
      state:     raw.state === true || raw.state === 'true' as any,
    });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
