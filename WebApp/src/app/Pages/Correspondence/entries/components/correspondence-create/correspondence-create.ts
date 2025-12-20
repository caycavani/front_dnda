import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ValidationService } from '../../../../../shared/validators/validation.service';
import { CORRESPONDENCE_VALIDATION_MESSAGES } from '../../constants/correspondence-validation-messages.const';
import { CustomerService } from '../../../customer/services/customer.service';
import { CustomerModel } from '../../../customer/models/customer.model';
import { DependencyService } from '../../../dependency/services/dependency.service';
import { DependencyModel } from '../../../dependency/models/dependency.model';
import { ProcesTypeService } from '../../../procesType/services/procesType.service';
import { ProceTypeModel } from '../../../procesType/models/procesType.model';
import { forkJoin, Observable } from 'rxjs';
import { CorrespondenceService } from '../../services/correspondence.service';
import { CorrespondenceModel } from '../../models/correspondence.moodel';
import { CorrespondenceDialogData, DialogMode } from '../../constants/correspondence-dialog-data';
import { CorrespondenceDialogResult } from '../../constants/correspondence-dialog-result.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-correspondence-create',
  imports: [ReactiveFormsModule],
  templateUrl: './correspondence-create.html',
  styleUrl: './correspondence-create.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CorrespondenceCreate implements OnInit {
  private dialogRef = inject(DialogRef<CorrespondenceDialogResult>);
  private data = inject<CorrespondenceDialogData>(DIALOG_DATA);
  private fb = inject(FormBuilder);
  public validation = inject(ValidationService);
  private customerService = inject(CustomerService);
  private dependencyService = inject(DependencyService);
  private procesTypeService = inject(ProcesTypeService);
  private correspondeceService = inject(CorrespondenceService);
  isSubmitting = false;
  validationMessages = CORRESPONDENCE_VALIDATION_MESSAGES;

  customers = signal<CustomerModel[]>([]);
  dependencies = signal<DependencyModel[]>([]);
  processTypes = signal<ProceTypeModel[]>([]);
  private selectedFile: File | null = null;

  mode: DialogMode = 'create';

  form = this.fb.nonNullable.group({
    correspondenceType: ['', [Validators.required]],

    sender: ['', [Validators.required]],

    dependency: ['', [Validators.required]],

    processType: ['', [Validators.required]],

    folios: ['', [Validators.required]],

    annexes: ['', [Validators.required]],

    subject: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]],

    observations: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]],

    hasExtensionDays: ['', Validators.required],

    extensionDays: [{ value: '', disabled: true }],

    entryType: ['', [Validators.required]],

    file: [null],
  });

  ngOnInit(): void {
    this.mode = this.data.mode;

    this.initExtensionDaysControl();
    this.loadCatalogsInParallel();

    if (this.mode === 'edit' && this.data.correspondence) {
      this.patchForm(this.data.correspondence);
    }
  }

  private patchForm(c: CorrespondenceModel): void {
    this.form.patchValue({
      correspondenceType: String(c.CorrespondenceType),
      sender: String(c.RemitterId),
      dependency: String(c.DestinationDependencyId),
      processType: String(c.ProcessTypeId),
      folios: String(c.FoliosNumber),
      annexes: String(c.AnnexesNumber),
      subject: c.Subject,
      observations: c.Observations,
      hasExtensionDays: c.HasExtensionDays ? '1' : '0',
      extensionDays: c.ExtensionDays ? String(c.ExtensionDays) : '',
      entryType: String(c.TypeEntryDocument),
    });

    if (c.HasExtensionDays) {
      this.form.controls.extensionDays.enable();
    }
  }

  private initExtensionDaysControl(): void {
    this.form.controls.hasExtensionDays.valueChanges.subscribe((value) => {
      const extensionDays = this.form.controls.extensionDays;

      if (value === '1') {
        extensionDays.enable();
      } else {
        extensionDays.disable();
        extensionDays.reset();
      }
    });
  }

  private loadCatalogsInParallel(): void {
    forkJoin({
      customers: this.customerService.getAll(),
      dependencies: this.dependencyService.getAll(),
      processTypes: this.procesTypeService.getAll(),
    }).subscribe({
      next: ({ customers, dependencies, processTypes }) => {
        this.customers.set(customers);
        this.dependencies.set(dependencies);
        this.processTypes.set(processTypes);
      },
      error: (err) => {
        console.error('Error cargando catálogos', err);
      },
    });
  }
  cancel(): void {
    this.dialogRef.close();
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  private appendBasicFields(formData: FormData, value: any): void {
    formData.append('CorrespondenceType', value.correspondenceType);
    formData.append('RemitterId', value.sender);
    formData.append('DestinationDependencyId', value.dependency);
    formData.append('ProcessTypeId', value.processType);

    formData.append('FoliosNumber', value.folios);
    formData.append('AnnexesNumber', value.annexes);

    formData.append('Subject', value.subject);
    formData.append('Observations', value.observations);

    formData.append('TypeEntryDocument', value.entryType);
  }

  private appendExtensionFields(formData: FormData, value: any): void {
    const hasExtension = value.hasExtensionDays === '1';

    formData.append('HasExtensionDays', String(hasExtension));

    if (hasExtension && value.extensionDays) {
      formData.append('ExtensionDays', value.extensionDays.toString());
    }
  }

  private appendFile(formData: FormData): void {
    if (!this.selectedFile) return;

    formData.append('FileDataDto.File', this.selectedFile);
  }

  private buildFormData(): FormData {
    const value = this.form.getRawValue();
    const formData = new FormData();

    this.appendBasicFields(formData, value);
    this.appendExtensionFields(formData, value);
    this.appendFile(formData);

    return formData;
  }

  private withId(formData: FormData): FormData {
    const id = this.data.correspondence!.CorrespondenceId;
    formData.append('CorrespondenceId', String(id));
    return formData;
  }

  onSubmit(): void {
    if (this.form.invalid || this.isSubmitting) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const formData = this.buildFormData();

    const request$: Observable<CorrespondenceModel | string> =
      this.mode === 'create'
        ? this.correspondeceService.add(formData)
        : this.correspondeceService.update(this.withId(formData));

    request$.subscribe({
      next: (result: CorrespondenceModel | string) => this.dialogRef.close({ data: result }),
      error: (err: HttpErrorResponse) => this.dialogRef.close({ error: err }),
      complete: () => (this.isSubmitting = false),
    });
  }
}
