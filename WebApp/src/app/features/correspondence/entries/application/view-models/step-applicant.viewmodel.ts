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
    documentNumber: ['', Validators.required],
    firstName: ['', Validators.required],
    firstLastName: ['', Validators.required],
    secondLastName: [''],
  });

  legalForm = this.fb.nonNullable.group({
    nit: ['', Validators.required],
    companyName: ['', Validators.required],
  });

  anonymousForm = this.fb.nonNullable.group({
    email: [''],
  });

  contactForm = this.fb.nonNullable.group({
    address: ['', Validators.required],
    city: ['', Validators.required],
    phone: ['', Validators.required],
    fax: [''],
    email: ['', Validators.required],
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
      });
    } finally {
      this.loading.set(false);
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
}
