import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  ViewEncapsulation,
} from '@angular/core';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslocoService } from '@ngneat/transloco';
import { StepApplicantViewModel } from 'app/features/correspondence/entries/application/view-models/step-applicant.viewmodel';
import { ApplicantSummary } from 'app/features/correspondence/entries/domain/entities/applicantSummary';
import { firstValueFrom } from 'rxjs';
import { ApplicantSearchDialogComponent } from '../../applicant-search-dialog/applicant-search-dialog.component';
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';

@Component({
  standalone: true,
  selector: 'app-step-applicant',
  templateUrl: './step-applicant.component.html',
  styleUrl: './step-applicant.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    FormErrorPipe,
  ],
  encapsulation: ViewEncapsulation.None,
})
export class StepApplicantComponent {
  readonly vm = inject(StepApplicantViewModel);
  private readonly matDialog = inject(MatDialog);
  private readonly injector = inject(Injector);

  async openSearch(): Promise<void> {
    const dialogRef = this.matDialog.open(ApplicantSearchDialogComponent, {
      width: '90vw',
      minWidth: '560px',
      maxWidth: '800px',
      disableClose: true,
      injector: this.injector,
    });

    const selected: ApplicantSummary | null = await firstValueFrom(dialogRef.afterClosed());
    if (!selected) return;
    await this.vm.loadAndPatch(selected.id);
  }
}
