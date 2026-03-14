import { Applicant } from '../entities/applicant';

export interface ApplicantSearchQuery {
  documentNumber?: string;
  firstName?: string;
  firstLastName?: string;
  pseudonym?: string;
}

export abstract class ApplicantSearchRepository {
  abstract search(query: ApplicantSearchQuery): Promise<Applicant[]>;
  abstract getById(id: string): Promise<Applicant>;
}
