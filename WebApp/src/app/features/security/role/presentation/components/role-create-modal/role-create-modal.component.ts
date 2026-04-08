import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Role } from "app/features/security/domain/entities/role";
import { FormErrorPipe } from "app/shared/pipes/form-error.pipe";
import { RoleModalViewModel } from "../../../application/view-models/role-modal.viewmodel";

@Component({
  selector: 'app-role-create-modal',
  standalone: true,
  templateUrl: './role-create-modal.component.html',
  styleUrl: './role-create-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, FormErrorPipe],
  providers: [RoleModalViewModel],
})
export class RoleCreateModalComponent {
  private readonly dialogRef = inject(MatDialogRef<RoleCreateModalComponent>);
  private readonly data: { mode: 'create' | 'edit'; role?: Role } = inject(MAT_DIALOG_DATA);

  readonly vm = inject(RoleModalViewModel);
  readonly mode = this.data?.mode ?? 'create';

  constructor() {
    if (this.mode === 'edit' && this.data.role) {
      this.vm.patchFromRole(this.data.role);
    }
  }

  async submit(): Promise<void> {
    if (this.mode === 'edit') {
      const success = await this.vm.update(this.data.role!.id);
      if (!success) return;
      this.dialogRef.close(this.vm.buildRole(this.data.role!.id));
    } else {
      const result = await this.vm.create();
      if (!result) return;
      this.dialogRef.close(result);
    }
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
