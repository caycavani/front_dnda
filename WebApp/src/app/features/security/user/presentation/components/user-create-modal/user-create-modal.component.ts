import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { UserFormViewModel } from 'app/features/security/user/application/view-models/user-form.viewmodel';
import { User } from 'app/features/security/user/domain/entities/user';
import { ValidationService } from 'app/shared/validators/validation.service';

@Component({
  selector: 'app-user-create-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-create-modal.component.html',
  styleUrl: './user-create-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [UserFormViewModel],
})
export class UserCreateModalComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<UserCreateModalComponent, User | null>);

  readonly vm         = inject(UserFormViewModel);
  readonly validation = inject(ValidationService);

  async ngOnInit(): Promise<void> {
    await this.vm.loadCatalogs();
  }

  // PRAGMATIC EXCEPTION: MatDialog.afterClosed() returns Observable (Angular Material).
  // firstValueFrom used in the parent Page as the only viable bridge. See handbook §4.4.
  async onSearchAD(): Promise<void> {
    const user = await this.vm.searchInAD();
    if (user) this.dialogRef.close(user);
  }

  async onSubmitFull(): Promise<void> {
    const user = await this.vm.submitFull();
    if (user) this.dialogRef.close(user);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
