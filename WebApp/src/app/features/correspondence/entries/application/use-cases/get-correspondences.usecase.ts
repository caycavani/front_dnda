import { inject, Injectable } from '@angular/core';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { Page } from 'app/shared/domain/page';

@Injectable()
export class GetCorrespondencesUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(page?: number | null, size?: number | null): Promise<Page<Correspondence>> {
    return await this.repository.getAll(page ?? 0, size ?? 10);
  }
}
