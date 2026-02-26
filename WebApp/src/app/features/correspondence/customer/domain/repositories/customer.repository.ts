import { Customer } from '../entities/customer.entity';

export abstract class CustomerRepository {
  abstract getAll(): Promise<Customer[]>;
}
