import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core";
import { UpsertCorrespondenceCommand } from "../../../application/commands/upsert-correspondence.command";
import { DIALOG_DATA, DialogRef } from "@angular/cdk/dialog";
import { CorrespondenceDialogData } from "app/Pages/Correspondence/entries/constants/correspondence-dialog-data";
import { CorrespondenceFormViewModel } from "../../../application/view-models/correspondence-form.viewmodel";
import { CORRESPONDENCE_VALIDATION_MESSAGES } from "app/Pages/Correspondence/entries/constants/correspondence-validation-messages.const";

@Component({
  standalone: true,
  selector: 'app-correspondence-modal',
  templateUrl: './correspondence-create-modal.component.html',
  styleUrls: ['./correspondence-create-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CorrespondenceModalComponent implements OnInit {
  private readonly dialogRef = inject(DialogRef<UpsertCorrespondenceCommand | null>);
  private readonly data = inject<CorrespondenceDialogData>(DIALOG_DATA);

  vm = inject(CorrespondenceFormViewModel);

  form = this.vm.form;
  isSubmitting = this.vm.loading;

  validationMessages = CORRESPONDENCE_VALIDATION_MESSAGES;

  async ngOnInit(): Promise<void> {
    await this.vm.initialize(this.data.mode, this.data.correspondence);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  async submit(): Promise<void> {
    if (this.vm.loading()) return;

    const success =
      this.data.mode === 'create'
        ? await this.vm.submitCreate()
        : await this.vm.submitUpdate(this.data.correspondence?.id!);

    if (!success) return;

    this.dialogRef.close(this.vm.buildCommand()!);
  }
}
