import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { StepApplicantViewModel } from '../../../application/view-models/step-applicant.viewmodel';
import { StepAttachmentsViewModel } from '../../../application/view-models/step-attachments.viewmodel';
import { StepRequestViewModel } from '../../../application/view-models/step-request.viewmodel';
import { RequesterKind } from '../../../domain/entities/applicant';
import { CorrespondenceRequest } from '../../../domain/entities/correspondence-request';
import { StepApplicantComponent } from './steps/step-applicant/step-applicant.component';
import { StepAttachmentsComponent } from './steps/step-attachments/step-attachments.component';
import { StepRequestComponent } from './steps/step-request/step-request.component';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';

@Component({
  standalone: true,
  selector: 'app-correspondence-modal',
  templateUrl: './correspondence-create-modal.component.html',
  styleUrls: ['./correspondence-create-modal.component.scss'],
  imports: [
    MatStepperModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    StepRequestComponent,
    StepApplicantComponent,
    StepAttachmentsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { showError: true },
    },
  ],
})
export class CorrespondenceModalComponent {
  private readonly dialogRef = inject(MatDialogRef<CorrespondenceModalComponent>);
  private readonly notificationService = inject(NotificationService);

  readonly stepRequestVm = inject(StepRequestViewModel);
  readonly stepApplicantVm = inject(StepApplicantViewModel);
  readonly stepAttachmentsVm = inject(StepAttachmentsViewModel);

  submitting = signal(false);
  step1Completed = signal(false);
  step2Completed = signal(false);
  stepApplicantVisible = signal(false);

  constructor() {
    effect(() => {
      console.trace('stepApplicantVisible changed to:', this.stepApplicantVisible());
    });
  }

  onRequesterTypeChange(kind: RequesterKind): void {
    this.stepApplicantVm.setRequesterKind(kind);
  }

  canAdvanceFromStep1(): boolean {
    const valid = this.stepRequestVm.isValid();
    if (valid) {
      this.step1Completed.set(true);
      this.stepApplicantVisible.set(true);
      void this.stepApplicantVm.loadInitialData();

      const kind = this.stepApplicantVm.requesterKind();
      if (kind === 'natural') {
        void this.stepApplicantVm.loadDocumentTypes();
      }
    }
    return valid;
  }

  canAdvanceFromStep2(): boolean {
    const valid = this.stepApplicantVm.isValid();
    if (valid) this.step2Completed.set(true);
    return valid;
  }

  async submit(): Promise<void> {
    if (!this.stepAttachmentsVm.isValid()) return;
    if (this.submitting()) return;

    this.submitting.set(true);
    try {
      const request = new CorrespondenceRequest(
        this.stepRequestVm.getRequestData(),
        this.stepApplicantVm.getApplicant(),
        this.stepAttachmentsVm.getAttachments(),
        this.stepAttachmentsVm.getObservations(),
      );

      await this.stepAttachmentsVm.submit(request);
      this.notificationService.show({
        type: 'success',
        message: 'features.correspondence.create.success',
      });
      this.dialogRef.close(true);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.create.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.submitting.set(false);
    }
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
