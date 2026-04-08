import { Customer } from '../../domain/entities/customer.entity';
import { CustomerDto } from '../dto/customer.dto';

export class CustomerMapper {
  static fromDto(dto: CustomerDto): Customer {
    return new Customer(
      dto.CustomerId,
      dto.FullName,
      dto.Username,
      dto.Email,
      dto.FailedLoginAttempts,
      dto.State,
      dto.StateName,
    );
  }
}
