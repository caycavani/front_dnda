import { inject, Injectable } from '@angular/core';
import { UserCatalogRepository } from '../../domain/repositories/user-catalog.repository';

@Injectable({ providedIn: 'root' })
export class GetUserCatalogsUseCase {
  private repo = inject(UserCatalogRepository);

  execute() {
    return Promise.all([
      this.repo.getCountries(),
      this.repo.getDependencies(),
      this.repo.getRoles(),
    ]);
  }
}
