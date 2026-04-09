import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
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
import { CorrespondenceModalViewModel } from '../../../application/view-models/correspondence-modal.viewmodel';
import { CorrespondenceDetail } from '../../../domain/entities/correspondence-detail';

@Component({
  standalone: true,
  selector: 'app-correspondence-modal',
  templateUrl: './correspondence-modal.component.html',
  styleUrls: ['./correspondence-modal.component.scss'],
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
    StepRequestViewModel,
    StepApplicantViewModel,
    StepAttachmentsViewModel,
    CorrespondenceModalViewModel,
  ],
})
export class CorrespondenceModalComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<CorrespondenceModalComponent>);
  private readonly notificationService = inject(NotificationService);
  private readonly data = inject(MAT_DIALOG_DATA);
  readonly mode = this.data?.mode ?? 'create';

  readonly stepRequestVm = inject(StepRequestViewModel);
  readonly stepApplicantVm = inject(StepApplicantViewModel);
  readonly stepAttachmentsVm = inject(StepAttachmentsViewModel);
  readonly stepIcons = ['description', 'person', 'attach_file'];
  readonly vm = inject(CorrespondenceModalViewModel);

  submitting = signal(false);
  step1Completed = signal(false);
  step2Completed = signal(false);
  stepApplicantVisible = signal(false);

  async ngOnInit(): Promise<void> {
    await this.stepRequestVm.initialize();

    if (this.mode === 'edit') {
      await this.loadForEdit(this.data.correspondence.id);
    } else if (this.mode === 'view') {
      await this.loadForView(this.data.correspondence.id);
    }
  }

  private async loadForEdit(id: number): Promise<void> {
    await this.vm.loadDetail(id);
    const detail = this.vm.detail();
    if (!detail) return;

    await this.prepareStep2Catalogs(detail);

    if (detail.request.dependency) {
      await this.stepRequestVm.loadProcessTypes(Number(detail.request.dependency));
    }

    this.patchAllSteps(detail);

    this.step1Completed.set(true);
    this.step2Completed.set(true);
    this.stepApplicantVisible.set(true);
  }

  private async loadForView(id: number): Promise<void> {
    await this.loadForEdit(id);
    this.disableAllForms();
  }

  private disableAllForms(): void {
    this.stepRequestVm.form.disable();
    this.stepApplicantVm.naturalForm.disable();
    this.stepApplicantVm.legalForm.disable();
    this.stepApplicantVm.anonymousForm.disable();
    this.stepApplicantVm.contactForm.disable();
    this.stepAttachmentsVm.form.disable();
  }

  private async prepareStep2Catalogs(detail: CorrespondenceDetail): Promise<void> {
    await this.stepApplicantVm.loadInitialData();
    const isNatural = !!detail.applicant.naturalPerson;
    if (isNatural) await this.stepApplicantVm.loadDocumentTypes();
  }

  private patchAllSteps(detail: CorrespondenceDetail): void {
    this.stepRequestVm.patchFromDetail(detail);
    this.stepApplicantVm.patchFromDetail(detail);
    this.stepAttachmentsVm.patchFromDetail(detail);
  }

  onRequesterTypeChange(kind: RequesterKind): void {
    this.stepApplicantVm.setRequesterKind(kind);
  }

  canAdvanceFromStep1(): boolean {
    const valid = this.stepRequestVm.isValid();
    if (valid) {
      this.step1Completed.set(true);
      this.stepApplicantVisible.set(true);

      if (this.mode === 'create') {
        void this.stepApplicantVm.loadInitialData();
        const kind = this.stepApplicantVm.requesterKind();
        if (kind === 'natural') {
          void this.stepApplicantVm.loadDocumentTypes();
        }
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
      await this.saveCorrespondence();
      this.notificationService.show({
        type: 'success',
        message:
          this.mode === 'edit'
            ? 'features.correspondence.update.success'
            : 'features.correspondence.create.success',
      });
      this.dialogRef.close(true);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message:
          this.mode === 'edit'
            ? 'features.correspondence.update.error'
            : 'features.correspondence.create.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.submitting.set(false);
    }
  }

  private buildRequest(): CorrespondenceRequest {
    return new CorrespondenceRequest(
      this.stepRequestVm.getRequestData(),
      this.stepApplicantVm.getApplicant(),
      this.stepAttachmentsVm.getAttachments(),
      this.stepAttachmentsVm.getObservations(),
      this.stepAttachmentsVm.getPhysicalDocuments(),
    );
  }

  private async saveCorrespondence(): Promise<void> {
    const request = this.buildRequest();
    if (this.mode === 'edit') {
      await this.stepAttachmentsVm.update(this.data.correspondence.id, request);
    } else {
      await this.stepAttachmentsVm.submit(request);
    }
  }

  navigateFromStep1(stepper: MatStepper): void {
    if (this.mode === 'view') {
      stepper.next();
      return;
    }
    if (this.canAdvanceFromStep1()) stepper.next();
  }

  navigateFromStep2(stepper: MatStepper): void {
    if (this.mode === 'view') {
      stepper.next();
      return;
    }
    if (this.canAdvanceFromStep2()) stepper.next();
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
