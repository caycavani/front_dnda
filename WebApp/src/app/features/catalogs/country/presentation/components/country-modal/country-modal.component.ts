import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Country } from '../../../domain/entities/country.entity';

export interface CountryModalData {
  mode:     'create' | 'edit';
  country?: Country;
}

export interface CountryModalResult {
  name:    string;
  isoCode: string;
  state:   number;
}

@Component({
  selector: 'app-country-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './country-modal.component.html',
  styleUrl: './country-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryModalComponent {
  private readonly dialogRef = inject(
    MatDialogRef<CountryModalComponent, CountryModalResult | null>,
  );
  private readonly data = inject<CountryModalData>(MAT_DIALOG_DATA);
  private readonly fb   = inject(FormBuilder);

  readonly mode    = this.data.mode;
  readonly saving  = signal(false);

  readonly form = this.fb.group({
    name:    [this.data.country?.name    ?? '', [Validators.required, Validators.maxLength(100)]],
    isoCode: [this.data.country?.isoCode ?? '', [Validators.required, Validators.maxLength(3)]],
    state:   [this.data.country?.state   ?? 1,  Validators.required],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.dialogRef.close({
      name:    raw.name!,
      isoCode: raw.isoCode!,
      state:   Number(raw.state),
    });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
