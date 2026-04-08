import { inject, Injectable, signal } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { FormBuilder, Validators } from '@angular/forms';
import { ApplicantSummary, getDisplayName } from '../../domain/entities/applicantSummary';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { ApplicantSearchQuery } from '../../domain/repositories/applicant-search.repository';

@Injectable()
export class ApplicantSearchDialogViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly fb = inject(FormBuilder);
  private readonly notificationService = inject(NotificationService);

  selected = signal<ApplicantSummary | null>(null);
  searchResults = signal<ApplicantSummary[]>([]);
  searchNotFound = signal(false);
  searching = signal(false);

  searchForm = this.fb.nonNullable.group({
    documentNumber: ['', Validators.pattern(/^\d{6,15}$/)],
    fullName: ['', Validators.maxLength(50)],
    firstLastName: [''],
    pseudonym: [''],
  });

  async search(): Promise<void> {
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      return;
    }
    this.searching.set(true);
    this.searchNotFound.set(false);
    this.searchResults.set([]);
    console.log('form value:', this.searchForm.getRawValue());
    try {
      const results = await this.facade.searchApplicants(this.searchForm.getRawValue());
      if (results.length === 0) {
        this.searchNotFound.set(true);
        return;
      }
      this.searchResults.set(results);
      console.log('result mock:', this.searchResults);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.search.searchError',
        detail: extractHttpError(error),
      });
    } finally {
      this.searching.set(false);
    }
  }

  getDisplayName(summary: ApplicantSummary): string {
    return getDisplayName(summary); 
  }

  clear(): void {
    this.searchForm.reset();
    this.searchResults.set([]);
    this.searchNotFound.set(false);
    this.selected.set(null);
  }

  select(summary: ApplicantSummary): void {
    this.selected.set(summary);
  }
}
