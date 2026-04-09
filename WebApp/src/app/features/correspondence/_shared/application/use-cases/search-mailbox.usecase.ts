import { Injectable, inject } from '@angular/core';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import {
  CorrespondenceFilterField,
  CorrespondenceRepository,
} from '../../domain/repositories/correspondence.repository';

@Injectable()
export class SearchMailboxUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    return this.repository.searchMailbox(field, value);
  }
}
