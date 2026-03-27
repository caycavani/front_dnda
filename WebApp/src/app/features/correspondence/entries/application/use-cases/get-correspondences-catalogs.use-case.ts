import { inject, Injectable } from '@angular/core';
import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';

@Injectable()
export class GetCorrespondenceCatalogsUseCase {
  private readonly repo = inject(CorrespondenceCatalogRepository);

  async execute() {
    const [
      requesterTypes,
      representativeQualities,
      dependencies,
      receptionMedia,
    ] = await Promise.allSettled([
      this.repo.getRequesterTypes(),
      this.repo.getRepresentativeQualities(),
      this.repo.getDependencies(),
      this.repo.getReceptionMedia(),
    ]);

    return {
      requesterTypes: requesterTypes.status === 'fulfilled' ? requesterTypes.value : { items: [] },
      representativeQualities:
        representativeQualities.status === 'fulfilled'
          ? representativeQualities.value
          : { items: [] },
      dependencies: dependencies.status === 'fulfilled' ? dependencies.value : { items: [] },
      receptionMedia: receptionMedia.status === 'fulfilled' ? receptionMedia.value : { items: [] },
    };
  }
}
