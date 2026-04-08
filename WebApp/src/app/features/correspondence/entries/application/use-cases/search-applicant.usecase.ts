import { inject, Injectable } from '@angular/core';
import {
  ApplicantSearchQuery,
  ApplicantSearchRepository,
} from '../../domain/repositories/applicant-search.repository';
import { ApplicantSummary } from '../../domain/entities/applicantSummary';

@Injectable()
export class SearchApplicantUseCase {
  private readonly repository = inject(ApplicantSearchRepository);

  async execute(query: ApplicantSearchQuery): Promise<ApplicantSummary[]> {
    const hasAtLeastOneFilter = Object.values(query).some((v) => !!v);
    if (!hasAtLeastOneFilter) throw new Error('SEARCH_REQUIRES_AT_LEAST_ONE_FILTER');
    return this.repository.search(query);
  }
}
