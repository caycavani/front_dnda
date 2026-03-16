import { inject, Injectable, signal } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { FormBuilder, Validators } from '@angular/forms';
import { ApplicantSummary } from '../../domain/entities/applicantSummary';
import { Applicant, RequesterKind } from '../../domain/entities/applicant';
import { ApplicantSearchQuery } from '../../domain/repositories/applicant-search.repository';

@Injectable()
export class StepApplicantViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly fb = inject(FormBuilder);

  loading = signal(false);
  searching = signal(false);
  searchResults = signal<ApplicantSummary[]>([]);
  searchNotFound = signal(false);

  requesterKind = signal<RequesterKind | null>(null);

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
    web: [''],
  });

  setRequesterKind(kind: RequesterKind): void {
    this.requesterKind.set(kind);
    // Limpia resultados anteriores al cambiar tipo
    this.searchResults.set([]);
    this.searchNotFound.set(false);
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
      kind === 'natural'
        ? this.naturalForm.valid
        : kind === 'legal'
          ? this.legalForm.valid
          : /* anonymous */ true;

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

    if (kind === 'natural') {
      return Applicant.createNatural(this.naturalForm.getRawValue(), contact);
    }
    if (kind === 'legal') {
      return Applicant.createLegal(this.legalForm.getRawValue(), contact);
    }
    return Applicant.createAnonymous(this.anonymousForm.getRawValue());
  }
}
