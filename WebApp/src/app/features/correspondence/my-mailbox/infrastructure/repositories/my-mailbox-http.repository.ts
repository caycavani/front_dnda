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

// TODO: confirmar todos los endpoints con backend
@Injectable()
export class MyMailboxHttpRepository implements MyMailboxRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/correspondence`;

  async getAll(page = 0, size = 10): Promise<Page<Correspondence>> {
    // TODO: confirmar endpoint con backend
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CorrespondenceDto>>>(`${this.baseUrl}/my-mailbox`, {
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
