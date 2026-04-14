import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { UserFacade } from 'app/features/security/user/application/facades/user.facade';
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
  private readonly dialogRef           = inject(MatDialogRef<UserCreateModalComponent, User | null>);
  private readonly facade              = inject(UserFacade);
  private readonly notificationService = inject(NotificationService);
  private readonly fb                  = inject(FormBuilder);

  readonly vm         = inject(UserFormViewModel);
  readonly validation = inject(ValidationService);

  readonly validationMessages = this.vm.validationMessages;

  phase        = signal<'ad' | 'full'>('ad');
  searching    = signal(false);
  showPassword = signal(false);

  adForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  fullForm = this.fb.group({
    fullName:       ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    lastName:       ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    secondLastName: [''],
    username:       ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    password:       ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]],
    email:          [''],
    countryId:      ['', Validators.required],
    dependencyId:   ['', Validators.required],
  });

  async ngOnInit(): Promise<void> {
    await this.vm.loadCatalogs();
  }

  async searchInAD(): Promise<void> {
    if (this.adForm.invalid || this.searching()) {
      this.adForm.markAllAsTouched();
      return;
    }

    this.searching.set(true);
    this.adForm.disable();

    try {
      const email = this.adForm.getRawValue().email!;
      const user  = await this.facade.create({ email });

      this.notificationService.show({ type: 'success', message: 'features.security.users.createSuccess' });
      this.dialogRef.close(user);
    } catch (error: any) {
      this.adForm.enable();

      if (error?.status === 400) {
        // Domain not allowed: show error and stay on AD phase
        this.notificationService.show({
          type:    'error',
          message: 'features.security.users.domainError',
          detail:  extractHttpError(error),
        });
      } else {
        // AD failure (503) or network error: show error and allow manual creation
        this.notificationService.show({
          type:    'error',
          message: 'features.security.users.adError',
          detail:  extractHttpError(error),
        });
        this.fullForm.patchValue({ email: this.adForm.getRawValue().email ?? '' });
        this.phase.set('full');
      }
    } finally {
      this.searching.set(false);
    }
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  async submitFull(): Promise<void> {
    if (this.fullForm.invalid || this.searching()) {
      this.fullForm.markAllAsTouched();
      return;
    }

    this.searching.set(true);
    this.fullForm.disable();

    try {
      const raw     = this.fullForm.getRawValue();
      const command = this.vm.buildCommand({ ...raw, status: 'Active' });
      const user    = await this.facade.create(command);

      this.notificationService.show({ type: 'success', message: 'features.security.users.createSuccess' });
      this.dialogRef.close(user);
    } catch (error: any) {
      this.fullForm.enable();
      this.notificationService.show({
        type:    'error',
        message: 'features.security.users.createError',
        detail:  extractHttpError(error),
      });
    } finally {
      this.searching.set(false);
    }
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
