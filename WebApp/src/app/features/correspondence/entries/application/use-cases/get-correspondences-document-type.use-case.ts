import { inject, Injectable } from '@angular/core';
import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';
import { DocumentTypeRef } from '../../domain/references/document-types';
import { Page } from 'app/shared/domain/page';

@Injectable()
export class GetCorrespondenceDoucmentTypesUseCase {
  private readonly repo = inject(CorrespondenceCatalogRepository);

  async execute(): Promise<Page<DocumentTypeRef>> {
    return this.repo.getDocumentTypes();
  }
}
