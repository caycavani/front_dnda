import { Injectable, inject } from '@angular/core';
import { GetProcessTypesUseCase } from '../use-cases/get-process-types.usecase';
import { ProcessType } from '../../domain/entities/process-type.entity';

@Injectable({ providedIn: 'root' })
export class ProcessTypeFacade {
  private readonly getProcessTypesUseCase = inject(GetProcessTypesUseCase);

  async getAll(): Promise<ProcessType[]> {
    return await this.getProcessTypesUseCase.execute();
  }
}
