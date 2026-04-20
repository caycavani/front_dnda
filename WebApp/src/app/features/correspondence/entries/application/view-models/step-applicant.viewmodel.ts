import { computed, inject, Injectable, signal } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { FormBuilder, Validators } from '@angular/forms';
import { ApplicantSummary } from '../../domain/entities/applicantSummary';
import { Applicant, RequesterKind } from '../../domain/entities/applicant';
import { ApplicantSearchQuery } from '../../domain/repositories/applicant-search.repository';
import { toSignal } from '@angular/core/rxjs-interop';
import { DocumentTypeRef } from '../../domain/references/document-types';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { CountryRef } from '../../domain/references/country-ref';
import { CorrespondenceDetail } from '../../domain/entities/correspondence-detail';
import { EmailPrefillData } from 'app/features/correspondence/_shared/presentation/components/correspondence-modal/correspondence-modal.component';

@Injectable()
export class StepApplicantViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly fb = inject(FormBuilder);
  private readonly notificationService = inject(NotificationService);
  private documentTypesLoaded = false;
  private countriesLoaded = false;

  loading = signal(false);
  searching = signal(false);
  searchResults = signal<ApplicantSummary[]>([]);
  searchNotFound = signal(false);
  requesterKind = signal<RequesterKind | null>(null);
  documentTypes = signal<DocumentTypeRef[]>([]);
  countries = signal<CountryRef[]>([]);

  naturalForm = this.fb.nonNullable.group({
    documentType: ['', Validators.required],
    documentNumber: ['', [Validators.required, Validators.pattern(/^\d{6,15}$/)]],
    firstName: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(50)]],
    firstLastName: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(50)]],
    secondLastName: ['', Validators.maxLength(50)],
  });

  legalForm = this.fb.nonNullable.group({
    nit: ['', [Validators.required, Validators.pattern(/^\d{9,15}$/)]],
    companyName: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100),
        Validators.pattern(/^(?!\s*$).+/),
      ],
    ],
  });

  anonymousForm = this.fb.nonNullable.group({
    email: ['', [Validators.email, Validators.maxLength(100)]],
  });

  contactForm = this.fb.nonNullable.group({
    address: [
      '',
      [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(100),
        Validators.pattern(/^(?!\s*$).+/),
      ],
    ],
    city: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^\d{10,11}$/)]],
    fax: ['', Validators.pattern(/^\d{7,10}$/)],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
  });

  private readonly naturalFormStatus = toSignal(this.naturalForm.statusChanges, {
    initialValue: this.naturalForm.status,
  });
  private readonly legalFormStatus = toSignal(this.legalForm.statusChanges, {
    initialValue: this.legalForm.status,
  });
  private readonly anonymousFormStatus = toSignal(this.anonymousForm.statusChanges, {
    initialValue: this.anonymousForm.status,
  });
  private readonly contactFormStatus = toSignal(this.contactForm.statusChanges, {
    initialValue: this.contactForm.status,
  });

  formsStatus = computed(() => ({
    natural: this.naturalFormStatus(),
    legal: this.legalFormStatus(),
    anonymous: this.anonymousFormStatus(),
    contact: this.contactFormStatus(),
  }));

  setRequesterKind(kind: RequesterKind): void {
    const previousKind = this.requesterKind();

    if (previousKind !== kind) {
      this.naturalForm.reset();
      this.legalForm.reset();
      this.anonymousForm.reset();
      this.documentTypesLoaded = false;
      if (previousKind === 'anonymous') {
        this.contactForm.reset();
      }
    }

    this.requesterKind.set(kind);
    this.searchResults.set([]);
    this.searchNotFound.set(false);
  }

  async loadInitialData(): Promise<void> {
    if (this.countriesLoaded) return;
    this.countriesLoaded = true;
    this.loading.set(true);
    try {
      const result = await this.facade.getCorrespondenceCountryUseCase();
      this.countries.set(result.items);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.catalog.countriesError',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  patchFromDetail(detail: CorrespondenceDetail): void {
    const { applicant } = detail;

    if (applicant.naturalPerson) {
      this.requesterKind.set('natural');
      this.naturalForm.patchValue({
        ...applicant.naturalPerson,
        secondLastName: applicant.naturalPerson.secondLastName ?? undefined,
      });
    } else if (applicant.legalPerson) {
      this.requesterKind.set('legal');
      this.legalForm.patchValue(applicant.legalPerson);
    } else if (applicant.anonymous) {
      this.requesterKind.set('anonymous');
      this.anonymousForm.patchValue({
        email: applicant.anonymous.email ?? undefined,
      });
    }

    if (applicant.contact) {
      this.contactForm.patchValue({
        ...applicant.contact,
        fax: applicant.contact.fax ?? undefined,
      });
    }
  }

  async search(query: ApplicantSearchQuery): Promise<void> {
    this.searching.set(true);
    this.searchNotFound.set(false);
    this.searchResults.set([]);
    try {
      const results = await this.facade.searchApplicants(query);
      if (results.length === 0) {
        this.searchNotFound.set(true);
        return;
      }
      this.searchResults.set(results);
    } finally {
      this.searching.set(false);
    }
  }

  patchFromSummary(summary: ApplicantSummary): void {
    if (!this.kindsMatch(summary.kind)) {
      this.notificationService.show({
        type: 'warning',
        message: 'features.correspondence.applicant.kindMismatch',
      });
      return;
    }
    this.requesterKind.set(summary.kind);
    this.patchContactForm(summary);
    this.patchIdentityForm(summary);
  }

  private kindsMatch(incomingKind: RequesterKind): boolean {
    return this.requesterKind() === incomingKind;
  }

  private patchContactForm(summary: ApplicantSummary): void {
    this.contactForm.patchValue({
      address: summary.address,
      city: summary.city,
      phone: summary.phone,
      fax: summary.fax ?? '',
      email: summary.email,
    });
  }

  private patchIdentityForm(summary: ApplicantSummary): void {
    if (summary.kind === 'natural') {
      this.naturalForm.patchValue({
        documentType: summary.documentType,
        documentNumber: summary.documentNumber,
        firstName: summary.firstName,
        firstLastName: summary.firstLastName,
        secondLastName: summary.secondLastName ?? '',
      });
    } else {
      this.legalForm.patchValue({
        nit: summary.nit,
        companyName: summary.companyName,
      });
    }
  }

  async loadAndPatch(id: string): Promise<void> {
    this.loading.set(true);
    try {
      const applicant = await this.facade.getApplicantsById(id);
      this.patch(applicant);
    } finally {
      this.loading.set(false);
    }
  }

  private patch(applicant: Applicant): void {
    if (applicant.naturalPerson) {
      this.naturalForm.patchValue({
        ...applicant.naturalPerson,
        secondLastName: applicant.naturalPerson.secondLastName ?? undefined,
      });
    }
    if (applicant.legalPerson) {
      this.legalForm.patchValue(applicant.legalPerson);
    }
    if (applicant.contact) {
      this.contactForm.patchValue({
        ...applicant.contact,
        fax: applicant.contact.fax ?? undefined,
      });
    }
  }

  isValid(): boolean {
    const kind = this.requesterKind();
    if (!kind) return false;

    const specificFormValid =
      kind === 'natural' ? this.naturalForm.valid : kind === 'legal' ? this.legalForm.valid : true;

    const contactValid = kind !== 'anonymous' ? this.contactForm.valid : true;

    if (!specificFormValid) {
      kind === 'natural' ? this.naturalForm.markAllAsTouched() : this.legalForm.markAllAsTouched();
    }
    if (!contactValid) this.contactForm.markAllAsTouched();

    return specificFormValid && contactValid;
  }

  getInvalidFieldNames(): string {
    const naturalLabels: Record<string, string> = {
      documentType:   'Tipo de documento',
      documentNumber: 'Número de documento',
      firstName:      'Primer nombre',
      firstLastName:  'Primer apellido',
      secondLastName: 'Segundo apellido',
    };
    const legalLabels: Record<string, string> = {
      nit:         'NIT',
      companyName: 'Razón social',
    };
    const contactLabels: Record<string, string> = {
      address: 'Dirección',
      city:    'País',
      phone:   'Teléfono',
      email:   'Correo electrónico',
    };

    const kind = this.requesterKind();
    const specificForm = kind === 'natural' ? this.naturalForm : kind === 'legal' ? this.legalForm : null;
    const specificLabels = kind === 'natural' ? naturalLabels : legalLabels;

    const invalid: string[] = [];

    if (specificForm) {
      Object.entries(specificForm.controls)
        .filter(([, ctrl]) => ctrl.invalid)
        .forEach(([key]) => invalid.push(specificLabels[key] ?? key));
    }

    if (kind !== 'anonymous') {
      Object.entries(this.contactForm.controls)
        .filter(([, ctrl]) => ctrl.invalid)
        .forEach(([key]) => invalid.push(contactLabels[key] ?? key));
    }

    return invalid.join(', ');
  }

  getApplicant(): Applicant {
    const kind = this.requesterKind()!;
    const contact = this.contactForm.getRawValue();

    if (kind === 'natural') return Applicant.createNatural(this.naturalForm.getRawValue(), contact);
    if (kind === 'legal') return Applicant.createLegal(this.legalForm.getRawValue(), contact);
    return Applicant.createAnonymous(this.anonymousForm.getRawValue());
  }

  async loadDocumentTypes(): Promise<void> {
    if (this.documentTypesLoaded) return;
    this.loading.set(true);
    try {
      const result = await this.facade.getCorrespondenceDoucmentTypes();
      this.documentTypes.set(result.items);
      this.documentTypesLoaded = true;
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.catalog.documentTypesError',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  prefillFromEmail(data: EmailPrefillData): void {
    const firstDocType = this.documentTypes()[0];
    const colombia     = this.countries().find(
      (c) => c.name.toLowerCase().includes('colombia'),
    );

    this.naturalForm.patchValue({
      documentType: firstDocType ? String(firstDocType.id) : '',
      firstName:    data.fromName,
    });

    this.contactForm.patchValue({
      city:  colombia ? String(colombia.id) : '',
      email: data.from,
    });
  }
}
