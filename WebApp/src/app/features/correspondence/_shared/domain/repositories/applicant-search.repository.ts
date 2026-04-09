import { Applicant } from '../entities/applicant';
import { ApplicantSummary } from '../entities/applicantSummary';

export interface ApplicantSearchQuery {
  documentType?: string;
  documentNumber?: string;
  fullName?: string;
}

export abstract class ApplicantSearchRepository {
  abstract search(query: ApplicantSearchQuery): Promise<ApplicantSummary[]>;
  abstract getById(id: string): Promise<Applicant>;
}
