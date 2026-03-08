import { inject, Injectable } from '@angular/core';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';

@Injectable()
export class SearchMailboxUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    return this.repository.searchMailbox(field, value);
  }
}
