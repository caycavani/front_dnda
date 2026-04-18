import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';

@Injectable()
export class GetCorrespondencesUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(page?: number | null, size?: number | null): Promise<Page<Correspondence> | null> {
    return await this.repository.getAll(page ?? 0, size ?? 10);
  }
}
