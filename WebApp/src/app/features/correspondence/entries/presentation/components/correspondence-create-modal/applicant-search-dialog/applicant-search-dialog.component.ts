import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { StepApplicantViewModel } from 'app/features/correspondence/entries/application/view-models/step-applicant.viewmodel';
import { ApplicantSummary } from 'app/features/correspondence/entries/domain/entities/applicantSummary';

@Component({
  standalone: true,
  selector: 'app-applicant-search-dialog',
  templateUrl: './applicant-search-dialog.component.html',
  styleUrl: './applicant-search-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatTableModule,
    MatProgressSpinnerModule,
    MatIconModule,
  ],
})
export class ApplicantSearchDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<ApplicantSearchDialogComponent>);
  readonly vm = inject(StepApplicantViewModel);
  private readonly fb = inject(FormBuilder);

  selected = signal<ApplicantSummary | null>(null);
  displayedColumns = [
    'documentType',
    'documentNumber',
    'firstName',
    'firstLastName',
    'secondLastName',
  ];

  searchForm = this.fb.nonNullable.group({
    documentNumber: [''],
    firstName: [''],
    firstLastName: [''],
    pseudonym: [''],
  });

  async search(): Promise<void> {
    await this.vm.search(this.searchForm.getRawValue());
  }

  clear(): void {
    this.searchForm.reset();
    this.vm.searchResults.set([]);
    this.vm.searchNotFound.set(false);
    this.selected.set(null);
  }

  select(summary: ApplicantSummary): void {
    this.selected.set(summary);
  }

  confirm(): void {
    const s = this.selected();
    if (!s) return;
    this.dialogRef.close(s);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
