import { Applicant } from '../entities/applicant';
import { ApplicantSummary } from '../entities/applicantSummary';

export interface ApplicantSearchQuery {
  documentNumber?: string;
  firstName?: string;
  firstLastName?: string;
  pseudonym?: string;
}

export abstract class ApplicantSearchRepository {
  abstract search(query: ApplicantSearchQuery): Promise<ApplicantSummary[]>;
  abstract getById(id: string): Promise<Applicant>;
}
