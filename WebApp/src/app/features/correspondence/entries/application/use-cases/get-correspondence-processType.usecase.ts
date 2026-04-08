import { inject, Injectable } from '@angular/core';
import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';
import { ProcessTypeRef } from '../../domain/references/procesType-ref';

@Injectable()
export class GetCorrespondenceProcessTypesUseCase {
  private readonly repository = inject(CorrespondenceCatalogRepository);

  async execute(idDependency: number): Promise<ProcessTypeRef[]> {
    if (!idDependency || idDependency <= 0) return [];

    const types = await this.repository.getProcessTypesList(idDependency);

    return types;
    // return types.filter((t) => t.isActive);

  }
}
