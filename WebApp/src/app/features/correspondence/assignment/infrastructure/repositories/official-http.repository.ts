import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { environment } from 'environments/environment';
import { Official } from '../../domain/entities/official';
import { OfficialDto } from '../dto/official.dto';
import { OfficialMapper } from '../mappers/official.mapper';
import { OfficialRepository } from '../../domain/repositories/official.repository';

// TODO: confirmar endpoints con backend
@Injectable()
export class OfficialHttpRepository implements OfficialRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}`;

  async getAll(): Promise<Official[]> {
    // TODO: confirmar endpoint con backend
    const response = await firstValueFrom(
      this.http.get<ApiResult<OfficialDto[]>>(`${this.baseUrl}/officials`),
    );
    return ApiResultMapper.getDataList(response, OfficialMapper.toDomain);
  }
}
