import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { UpsertCorrespondenceCommand } from '../../../application/commands/upsert-correspondence.command';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { CorrespondenceDialogData } from 'app/Pages/Correspondence/entries/constants/correspondence-dialog-data';
import { CorrespondenceFormViewModel } from '../../../application/view-models/correspondence-form.viewmodel';
import { CORRESPONDENCE_VALIDATION_MESSAGES } from 'app/Pages/Correspondence/entries/constants/correspondence-validation-messages.const';
import { ReactiveFormsModule } from '@angular/forms';
import { ValidationService } from 'app/shared/validators/validation.service';

@Component({
  standalone: true,
  selector: 'app-correspondence-modal',
  templateUrl: './correspondence-create-modal.component.html',
  styleUrls: ['./correspondence-create-modal.component.scss'],
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
@Component({
  standalone: true,
  selector: 'app-correspondence-modal',
  templateUrl: './correspondence-modal.component.html',
  styleUrls: ['./correspondence-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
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

  async ngOnInit(): Promise<void> {
    await this.vm.initialize(this.data.mode, this.data.correspondence);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  async submit(): Promise<void> {
    if (this.vm.loading()) return;

    const command = this.vm.buildCommand();
    if (!command) return;

    if (this.mode === 'create') {
      if (!(await this.vm.submitCreate())) return;
      this.dialogRef.close(command);
      return;
    }

    const id = this.data.correspondence?.id;
    if (id == null) return;

    if (!(await this.vm.submitUpdate(id))) return;

    this.dialogRef.close(command);
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    this.form.patchValue({ file });
  }
}
