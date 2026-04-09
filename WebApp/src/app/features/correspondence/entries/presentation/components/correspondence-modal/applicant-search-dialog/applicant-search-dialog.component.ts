import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { ApplicantSearchDialogViewModel } from 'app/features/correspondence/entries/application/view-models/applicant-search-dialog.viewmodel';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';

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
    FormErrorPipe,
  ],
  providers: [ApplicantSearchDialogViewModel]
})
export class ApplicantSearchDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<ApplicantSearchDialogComponent>);
  protected readonly vm = inject(ApplicantSearchDialogViewModel);

  readonly displayedColumns = [
    'documentType',
    'fullName',
    'firstName',
    'firstLastName',
    'secondLastName',
  ];


  confirm(): void {
    const selected = this.vm.selected();
    console.log(selected);
    if (!selected) return;
    this.dialogRef.close(selected);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
