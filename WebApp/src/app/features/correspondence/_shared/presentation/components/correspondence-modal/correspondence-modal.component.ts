import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { StepApplicantViewModel } from 'app/features/correspondence/entries/application/view-models/step-applicant.viewmodel';
import { StepAttachmentsViewModel } from 'app/features/correspondence/entries/application/view-models/step-attachments.viewmodel';
import { StepRequestViewModel } from 'app/features/correspondence/entries/application/view-models/step-request.viewmodel';
import { RequesterKind } from 'app/features/correspondence/_shared/domain/entities/applicant';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { CorrespondenceRequest } from 'app/features/correspondence/_shared/domain/entities/correspondence-request';
import { StepApplicantComponent } from './steps/step-applicant/step-applicant.component';
import { StepAttachmentsComponent } from './steps/step-attachments/step-attachments.component';
import { StepRequestComponent } from './steps/step-request/step-request.component';
import { CorrespondenceModalViewModel } from 'app/features/correspondence/entries/application/view-models/correspondence-modal.viewmodel';
import { CorrespondenceDetail } from 'app/features/correspondence/_shared/domain/entities/correspondence-detail';

export interface EmailPrefillData {
  subject: string;
  body: string;
  fromName: string;
  from: string;
  emailId: string;
  emlFile?: File;
}

export interface CorrespondenceModalData {
  mode?: 'create' | 'edit' | 'view';
  correspondence?: Correspondence;
  fromEmail?: boolean;
  emailPrefill?: EmailPrefillData;
}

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
    MatProgressSpinnerModule,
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
  private readonly dialogRef =
    inject(MatDialogRef<CorrespondenceModalComponent, Correspondence | boolean | null>);
  private readonly notificationService = inject(NotificationService);
  private readonly data = inject<CorrespondenceModalData>(MAT_DIALOG_DATA);
  readonly mode = this.data?.mode ?? 'create';
  readonly fromEmail = this.data?.fromEmail ?? false;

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
      await this.loadForEdit(this.getRequiredCorrespondenceId());
    } else if (this.mode === 'view') {
      await this.loadForView(this.getRequiredCorrespondenceId());
    } else if (this.fromEmail) {
      await this.enableAllSteps();
    }
  }

  private async enableAllSteps(): Promise<void> {
    this.step1Completed.set(true);
    this.step2Completed.set(true);
    this.stepApplicantVisible.set(true);

    await Promise.all([
      this.stepApplicantVm.loadInitialData(),
      this.stepApplicantVm.loadDocumentTypes(),
    ]);

    const prefill = this.data.emailPrefill;
    if (prefill) {
      this.stepRequestVm.prefillFromEmail(prefill);
      this.stepApplicantVm.setRequesterKind('natural');
      this.stepApplicantVm.prefillFromEmail(prefill);
      if (prefill.emlFile) {
        this.stepAttachmentsVm.addEmlAttachment(prefill.emlFile);
      }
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
    if (!this.stepRequestVm.isValid()) {
      this.notificationService.show({
        type:    'warning',
        message: 'features.correspondence.create.step1Invalid',
        detail:  this.stepRequestVm.getInvalidFieldNames(),
      });
      return;
    }
    if (!this.stepApplicantVm.isValid()) {
      this.notificationService.show({
        type:    'warning',
        message: 'features.correspondence.create.step2Invalid',
        detail:  this.stepApplicantVm.getInvalidFieldNames(),
      });
      return;
    }
    if (!this.stepAttachmentsVm.isValid()) return;
    if (this.submitting()) return;

    this.submitting.set(true);
    this.toggleCreateInteractionLock(true);
    try {
      const createdCorrespondence = await this.saveCorrespondence();
      this.notificationService.show({
        type: 'success',
        message:
          this.mode === 'edit'
            ? 'features.correspondence.update.success'
            : 'features.correspondence.create.success',
      });
      this.dialogRef.close(createdCorrespondence ?? true);
    } catch (error: unknown) {
      this.toggleCreateInteractionLock(false);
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

  private async saveCorrespondence(): Promise<Correspondence | void> {
    const request = this.buildRequest();
    if (this.mode === 'edit') {
      await this.stepAttachmentsVm.update(this.getRequiredCorrespondenceId(), request);
      return;
    }

    return this.stepAttachmentsVm.submit(request);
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
    if (this.submitting()) return;
    this.dialogRef.close(null);
  }

  private getRequiredCorrespondenceId(): number {
    const correspondenceId = this.data.correspondence?.id;

    if (correspondenceId === undefined) {
      throw new Error('CORRESPONDENCE_ID_REQUIRED');
    }

    return correspondenceId;
  }

  private toggleCreateInteractionLock(locked: boolean): void {
    if (this.mode !== 'create') return;

    if (locked) {
      this.stepRequestVm.form.disable();
      this.stepApplicantVm.naturalForm.disable();
      this.stepApplicantVm.legalForm.disable();
      this.stepApplicantVm.anonymousForm.disable();
      this.stepApplicantVm.contactForm.disable();
      this.stepAttachmentsVm.form.disable();
      return;
    }

    this.stepRequestVm.form.enable();
    if (this.fromEmail) {
      this.stepRequestVm.form.controls['description'].disable();
    }
    this.stepApplicantVm.naturalForm.enable();
    this.stepApplicantVm.legalForm.enable();
    this.stepApplicantVm.anonymousForm.enable();
    this.stepApplicantVm.contactForm.enable();
    this.stepAttachmentsVm.form.enable();
  }
}
