import { Injectable, inject } from '@angular/core';
import { GetCustomersUseCase } from '../use-cases/get-customers.usecase';
import { Customer } from '../../domain/entities/customer.entity';

@Injectable({ providedIn: 'root' })
export class CustomerFacade {
  private readonly getCustomersUseCase = inject(GetCustomersUseCase);

  async getAll(): Promise<Customer[]> {
    return await this.getCustomersUseCase.execute();
  }
}
