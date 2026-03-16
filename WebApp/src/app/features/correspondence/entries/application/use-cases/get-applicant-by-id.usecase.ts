import { inject, Injectable } from '@angular/core';
import { ApplicantSearchRepository } from '../../domain/repositories/applicant-search.repository';
import { Applicant } from '../../domain/entities/applicant';

@Injectable()
export class GetApplicantByIdUseCase {
  private readonly repository = inject(ApplicantSearchRepository);

  async execute(id: string): Promise<Applicant> {
    return this.repository.getById(id);
  }
}
