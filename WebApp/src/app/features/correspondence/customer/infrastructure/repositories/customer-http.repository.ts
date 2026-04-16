import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { Customer } from '../../domain/entities/customer.entity';
import { CustomerDto } from '../dto/customer.dto';
import { CustomerMapper } from '../mappers/customer.mapper';
import { HttpClientService } from 'app/core/api/http-client.service';
import { environment } from 'environments/environment';

@Injectable({ providedIn: 'root' })
export class CustomerHttpRepository implements CustomerRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/api/v1/Customer`;

  async getAll(): Promise<Customer[]> {
    const response = await firstValueFrom(this.http.get<CustomerDto[]>(`${this.url}/CustomerList`));

    return response.map(CustomerMapper.fromDto);
  }
}
