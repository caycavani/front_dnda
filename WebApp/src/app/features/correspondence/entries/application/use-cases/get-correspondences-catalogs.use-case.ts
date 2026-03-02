import { inject, Injectable } from '@angular/core';
import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';

@Injectable({ providedIn: 'root' })
export class GetCorrespondenceCatalogsUseCase {
  private repo = inject(CorrespondenceCatalogRepository);

  execute() {
    return Promise.all([
      this.repo.getCountries(),
      this.repo.getDependencies(),
      this.repo.getProcesTypes(),
    ]);
  }
}
