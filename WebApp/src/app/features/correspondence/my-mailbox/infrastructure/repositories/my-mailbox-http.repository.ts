import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { environment } from 'environments/environment';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { CorrespondenceDto } from 'app/features/correspondence/_shared/infrastructure/dto/correspondence.dto';
import { CorrespondenceMapper } from 'app/features/correspondence/_shared/infrastructure/mappers/correspondence.mapper';
import { TransferResult } from '../../domain/entities/transfer-result.entity';
import { TransferPayload } from '../dto/transfer-payload.dto';
import { TransferResultDto } from '../dto/transfer-result.dto';
import { TransferResultMapper } from '../mappers/transfer-result.mapper';
import { MyMailboxRepository } from '../../domain/repositories/my-mailbox.repository';

@Injectable()
export class MyMailboxHttpRepository implements MyMailboxRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/api/v1`;
  private readonly baseUrlCorrespondence = `${this.baseUrl}/correspondence`;
  private readonly baseUrlTransfer = `${this.baseUrl}/CorrespondenceTracking`;

  async getAll(page: number, size: number): Promise<Page<Correspondence>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CorrespondenceDto>>>(`${this.baseUrlCorrespondence}/boxAssigned`, {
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

  async transfer(
    correspondenceIds: number[],
    toUserId: number,
    comments: string,
    fromDependencyId: number,
    toDependencyId: number,
  ): Promise<void> {
    const payload: TransferPayload = { correspondenceIds, toUserId, comments, fromDependencyId, toDependencyId };
    // TODO: confirmar endpoint con backend
    await firstValueFrom(
      this.http.post<ApiResult<void>>(`${this.baseUrlTransfer}`, payload),
    );
  }

  /**
   * TODO: activar cuando el backend soporte respuesta granular por item.
   * Reemplazar transfer por este método en el ViewModel.
   * El endpoint y payload no cambian, solo cambia la respuesta.
   */
  async transferWithGranularResult(
    correspondenceIds: number[],
    toUserId: number,
    comments: string,
    fromDependencyId: number,
    toDependencyId: number,
  ): Promise<TransferResult> {
    const payload: TransferPayload = { correspondenceIds, toUserId, comments, fromDependencyId, toDependencyId };
    // TODO: confirmar endpoint con backend
    const response = await firstValueFrom(
      this.http.post<ApiResult<TransferResultDto>>(`${this.baseUrlTransfer}`, payload),
    );
    return ApiResultMapper.getData(response, TransferResultMapper.toDomain);
  }
}
