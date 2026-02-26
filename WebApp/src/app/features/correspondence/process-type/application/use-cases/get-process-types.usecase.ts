import { inject } from '@angular/core';
import { ProcessTypeRepository } from '../../domain/repositories/process-type.repository';
import { ProcessType } from '../../domain/entities/process-type.entity';

export class GetProcessTypesUseCase {
  private readonly repository = inject(ProcessTypeRepository);

  async execute(): Promise<ProcessType[]> {
    return await this.repository.getAll();
  }
}
