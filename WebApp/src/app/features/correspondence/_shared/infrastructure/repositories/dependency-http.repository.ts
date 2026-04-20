import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { DependencyRef } from 'app/features/correspondence/_shared/domain/references/dependency-ref';
import { environment } from 'environments/environment';
import { DependencyRepository } from '../../domain/repositories/dependency.repository';
import { DependencyRefDto } from '../dto/dependency-ref.dto';
import { DependencyRefMapper } from '../mappers/dependency-ref.mapper';

@Injectable()
export class DependencyHttpRepository implements DependencyRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/api/v1`;

  async getAll(): Promise<DependencyRef[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<DependencyRefDto>>>(
        `${this.baseUrl}/dependencies`,
      ),
    );
    return PageMapper.fromApiResult(response, DependencyRefMapper.toDomain).items;
  }
}
