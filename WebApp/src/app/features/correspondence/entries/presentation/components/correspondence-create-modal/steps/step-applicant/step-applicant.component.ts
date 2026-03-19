import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  effect,
  inject,
  Injector,
  OnInit,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { StepApplicantViewModel } from 'app/features/correspondence/entries/application/view-models/step-applicant.viewmodel';
import { ApplicantSearchDialogComponent } from '../../applicant-search-dialog/applicant-search-dialog.component';
import { ApplicantSummary } from 'app/features/correspondence/entries/domain/entities/applicantSummary';
import { firstValueFrom, merge, Subject, takeUntil } from 'rxjs';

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
  ],
})
export class StepApplicantComponent {
  readonly vm = inject(StepApplicantViewModel);
  private readonly matDialog = inject(MatDialog);
  private readonly injector = inject(Injector);

  constructor() {
    effect(() => {
      const kind = this.vm.requesterKind();
      if (kind === 'natural') {
        void this.vm.loadDocumentTypes();
      }
    });
  }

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
