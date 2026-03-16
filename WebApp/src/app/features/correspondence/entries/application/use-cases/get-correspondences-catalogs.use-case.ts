import { inject, Injectable } from '@angular/core';
import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';

@Injectable()
export class GetCorrespondenceCatalogsUseCase {
  private readonly repo = inject(CorrespondenceCatalogRepository);

  async execute() {
    const [
      requesterTypes,
      representativeQualities,
      classificationTypes,
      dependencies,
      receptionMedia,
    ] = await Promise.all([
      this.repo.getRequesterTypes(),
      this.repo.getRepresentativeQualities(),
      this.repo.getProcessTypes(),
      this.repo.getDependencies(),
      this.repo.getReceptionMedia(),
    ]);

    return {
      requesterTypes,
      representativeQualities,
      classificationTypes,
      dependencies,
      receptionMedia,
    };
  }
}
