import { signal, inject } from '@angular/core';
import { CustomerFacade } from '../facades/customer.facade';
import { Customer } from '../../domain/entities/customer.entity';

export class CustomerListViewModel {
  private readonly facade = inject(CustomerFacade);

  customers = signal<Customer[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  async load() {
    this.loading.set(true);

    try {
      const data = await this.facade.getAll();
      this.customers.set(data);
    } catch {
      this.error.set('CUSTOMER_LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }
}
