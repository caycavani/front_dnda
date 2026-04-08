import { CustomerRefDto } from '../dto/customer-ref.dto';
import { CustomerRef } from '../../domain/references/customer-ref';

export class CustomerRefMapper {
  static toDomain(dto: CustomerRefDto): CustomerRef {
    return new CustomerRef(dto.CustomerId, dto.FullName);
  }
}
