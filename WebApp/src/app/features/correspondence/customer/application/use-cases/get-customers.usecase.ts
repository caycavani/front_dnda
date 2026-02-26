import { inject } from '@angular/core';
import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { Customer } from '../../domain/entities/customer.entity';

export class GetCustomersUseCase {
  private readonly repository = inject(CustomerRepository);

  async execute(): Promise<Customer[]> {
    return await this.repository.getAll();
  }
}
