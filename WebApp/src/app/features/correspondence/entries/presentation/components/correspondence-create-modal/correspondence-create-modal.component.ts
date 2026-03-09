import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, effect, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { ValidationService } from 'app/shared/validators/validation.service';
import { UpsertCorrespondenceCommand } from '../../../application/commands/upsert-correspondence.command';
import { CorrespondenceFormViewModel } from '../../../application/view-models/correspondence-form.viewmodel';
import { CorrespondenceDialogData } from '../../../constants/correspondence-dialog-data';
import { CORRESPONDENCE_VALIDATION_MESSAGES } from '../../../constants/correspondence-validation-messages.const';

@Component({
  standalone: true,
  selector: 'app-correspondence-modal',
  templateUrl: './correspondence-create-modal.component.html',
  styleUrls: ['./correspondence-create-modal.component.scss'],
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CorrespondenceFormViewModel],
})
export class CorrespondenceModalComponent implements OnInit {
  private readonly dialogRef = inject(DialogRef<UpsertCorrespondenceCommand | null>);
  private readonly data = inject<CorrespondenceDialogData>(DIALOG_DATA);

  vm = inject(CorrespondenceFormViewModel);
  validation = inject(ValidationService);

  form = this.vm.form;
  isSubmitting = this.vm.loading;

  validationMessages = CORRESPONDENCE_VALIDATION_MESSAGES;

  mode = this.data.mode;

  private readonly notificationService = inject(NotificationService);

  private readonly _ = effect(() => {
    const n = this.vm.notification();
    if (!n) return;
    this.notificationService.show(n);
    this.vm.clearNotification();
  });

  async ngOnInit(): Promise<void> {
    await this.vm.initialize(this.data.mode, this.data.correspondence);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  async submit(): Promise<void> {
    if (this.vm.loading()) return;

    if (this.mode === 'create') {
      const created = await this.vm.submitCreate();
      if (!created) return;
      this.dialogRef.close(created);
      return;
    }

    const id = this.data.correspondence?.id;
    if (id == null) return;
    const updated = await this.vm.submitUpdate(id);
    if (!updated) return;
    this.dialogRef.close();
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    this.form.patchValue({ file });
  }
}
