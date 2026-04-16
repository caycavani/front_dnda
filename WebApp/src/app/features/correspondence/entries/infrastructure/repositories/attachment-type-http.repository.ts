import { inject, Injectable } from '@angular/core';
import { AttachmentTypeRepository } from '../../domain/repositories/attachment-type.repository';
import { HttpClientService } from 'app/core/api/http-client.service';
import { environment } from 'environments/environment';
import { AttachmentType } from '../../domain/entities/attachment-type';
import { firstValueFrom } from 'rxjs';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { AttachmentTypeDto } from '../dto/attachment-type.dto';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { AttachmentTypeMapper } from '../mappers/attachment-type.mapper';

@Injectable()
export class AttachmentTypeHttpRepository implements AttachmentTypeRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/api/v1/attachmentType`;

  async getByProcessType(processTypeId: number): Promise<AttachmentType[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<AttachmentTypeDto>>>(
        `${this.baseUrl}/by-process-type/${processTypeId}`,
      ),
    );


    return PageMapper.fromApiResult(response, AttachmentTypeMapper.toDomain).items;
  }
}
