import { inject, Injectable } from '@angular/core';
import { UserCatalogRepository } from '../../domain/repositories/user-catalog.repository';

@Injectable()
export class GetUserCatalogsUseCase {
  private readonly repo = inject(UserCatalogRepository);

  execute() {
    return Promise.all([
      this.repo.getCountries(),
      this.repo.getDependencies(),
      this.repo.getPositions(),
      this.repo.getRoles(),
    ]);
  }
}
