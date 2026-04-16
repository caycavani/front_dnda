import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { environment } from 'environments/environment';
import { UserSummary } from '../../domain/entities/user-summary';
import { UserSummaryRepository } from '../../domain/repositories/user-summary.repository';
import { UserSummaryDto } from '../dto/user-summary.dto';
import { UserSummaryMapper } from '../mappers/user-summary.mapper';

@Injectable()
export class UserSummaryHttpRepository implements UserSummaryRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.auth}/api/v1/users/summary`;

  async getByDependency(dependencyId: number): Promise<UserSummary[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<UserSummaryDto[]>>(
        this.baseUrl,
        { params: { dependencyId } },
      ),
    );

    return ApiResultMapper.getDataList(response, UserSummaryMapper.toDomain);
  }
}
