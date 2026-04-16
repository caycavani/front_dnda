import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { CorrespondenceDto } from 'app/features/correspondence/_shared/infrastructure/dto/correspondence.dto';
import { CorrespondenceMapper } from 'app/features/correspondence/_shared/infrastructure/mappers/correspondence.mapper';
import { MyMailboxRepository } from '../../domain/repositories/my-mailbox.repository';

@Injectable()
export class MyMailboxHttpRepository implements MyMailboxRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/api/v1/correspondence`;

  async getAll(page: number, size: number): Promise<Page<Correspondence>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CorrespondenceDto>>>(`${this.baseUrl}/boxAssigned`, {
        params: { page, size },
      }),
    );
    return PageMapper.fromApiResult(response, CorrespondenceMapper.toDomain);
  }

  async giveOutput(correspondenceIds: number[], observations: string): Promise<void> {
    // TODO: confirmar endpoint con backend
    await firstValueFrom(
      this.http.post<ApiResult<void>>(`${this.baseUrl}/give-output`, {
        correspondenceIds,
        observations,
      }),
    );
  }

  async transfer(correspondenceId: number): Promise<void> {
    // TODO: confirmar endpoint y payload con backend
    await firstValueFrom(
      this.http.post<ApiResult<void>>(`${this.baseUrl}/${correspondenceId}/transfer`, {}),
    );
  }
}
