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
import { UserSummary } from '../../domain/entities/user-summary';
import { UserSummaryDto } from '../dto/user-summary.dto';
import { UserSummaryMapper } from '../mappers/user-summary.mapper';
import { ValidationRepository } from '../../domain/repositories/validation.repository';

@Injectable()
export class ValidationHttpRepository implements ValidationRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/correspondence`;
  private readonly boxUrl = `${environment.api.correspondenceManager}/correspondenceBox`;
  private readonly authUrl = `${environment.api.auth}`;

  async getAll(page: number, size: number): Promise<Page<Correspondence>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CorrespondenceDto>>>(
        `${this.baseUrl}/pending`,
        {
          params: { page, size },
        },
      ),
    );

    return PageMapper.fromApiResult(response, CorrespondenceMapper.toDomain);
  }

  async accept(id: number, userId: number, description: string): Promise<void> {
    await firstValueFrom(
      this.http.post<ApiResult<void>>(this.boxUrl, {
        Decision: 2,
        CorrespondenceId: id,
        IsAccepted: true,
        Description: description,
        UserId: userId,
      }),
    );
  }

  async reject(id: number, reason: string): Promise<void> {
    await firstValueFrom(
      this.http.post<ApiResult<void>>(this.boxUrl, {
        Decision: 3,
        CorrespondenceId: id,
        IsAccepted: false,
        Description: `Rechazado por motivo de: ${reason} el ${new Date().toLocaleString()}`,
      }),
    );
  }

  async getUsersByDependency(dependencyId: number): Promise<UserSummary[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<UserSummaryDto[]>>(
        `${this.authUrl}/users/summary`,
        { params: { dependencyId } },
      ),
    );

    return ApiResultMapper.getDataList(response, UserSummaryMapper.toDomain);
  }
}
