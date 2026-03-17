import { inject, Injectable } from '@angular/core';
import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';
import { Page } from 'app/shared/domain/page';
import { RepresentativeQualityRef } from '../../domain/references/representative-quality.ref';

@Injectable()
export class GetRepresentativeQualitiesUseCase {
  private readonly repo = inject(CorrespondenceCatalogRepository);

  async execute(requesterId: number): Promise<Page<RepresentativeQualityRef>> {
    return this.repo.getRepresentativeQualities(requesterId);
  }
}
