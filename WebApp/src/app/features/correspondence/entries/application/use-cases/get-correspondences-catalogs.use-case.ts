import { inject, Injectable } from '@angular/core';
import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';

@Injectable()
export class GetCorrespondenceCatalogsUseCase {
  private readonly repo = inject(CorrespondenceCatalogRepository);

  execute() {
    return Promise.all([
      this.repo.getCustomers(),
      this.repo.getDependencies(),
      this.repo.getProcessTypes(),
    ]);
  }
}
