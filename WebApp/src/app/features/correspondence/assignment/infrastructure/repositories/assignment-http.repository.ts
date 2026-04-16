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
import { AssignmentRepository } from '../../domain/repositories/assignment.repository';

@Injectable()
export class AssignmentHttpRepository implements AssignmentRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/api/v1/correspondence`;

  async getAll(page: number, size: number): Promise<Page<Correspondence>> {
    // TODO: confirmar con backend que GET /correspondence/boxAssigned responde correctamente.
    // Activar la llamada real quitando el comentario de abajo y eliminando el mock.
    //
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CorrespondenceDto>>>(
        `${this.baseUrl}/boxAssigned`,
        {
          params: { page, size },
        },
      ),
    );
    return PageMapper.fromApiResult(response, CorrespondenceMapper.toDomain);
  }

  //   const mock: ApiResult<PaginatedApiResult<CorrespondenceDto>> = {
  //     HasError: false,
  //     Messages: '',
  //     StatusCode: 200,
  //     ExceptionMessage: null,
  //     Data: {
  //       Items: [
  //         {
  //           CorrespondenceId: 10,
  //           RadicationCode: 'RAD-2026-0010',
  //           StateInDays: '2/10',
  //           AssignedToId: null,
  //           AssignedToIdName: '',
  //           State: 2,
  //           StateName: 'Aceptada',
  //           RemitterId: 20,
  //           RemitterIdName: 'Carlos Ramírez',
  //           Subject: 'Solicitud de permiso de construcción',
  //           DestinationDependencyId: 4,
  //           DestinationDependencyIdName: 'Dirección Jurídica',
  //           ProcessTypeId: 1,
  //           ProcessTypeIdName: 'Derecho de Petición',
  //           CreatedDate: '2026-04-05T09:00:00',
  //           CreatedUser: 1,
  //           UpdatedDate: null,
  //           UpdatedUser: null,
  //         },
  //         {
  //           CorrespondenceId: 11,
  //           RadicationCode: 'RAD-2026-0011',
  //           StateInDays: '5/10',
  //           AssignedToId: null,
  //           AssignedToIdName: '',
  //           State: 2,
  //           StateName: 'Aceptada',
  //           RemitterId: 21,
  //           RemitterIdName: 'CONSTRUCTORA DEMO LTDA',
  //           Subject: 'Recurso de reposición por sanción administrativa',
  //           DestinationDependencyId: 4,
  //           DestinationDependencyIdName: 'Dirección Jurídica',
  //           ProcessTypeId: 2,
  //           ProcessTypeIdName: 'Recurso',
  //           CreatedDate: '2026-04-07T11:15:00',
  //           CreatedUser: 1,
  //           UpdatedDate: null,
  //           UpdatedUser: null,
  //         },
  //       ],
  //       PageNumber: page,
  //       PageSize: size,
  //       TotalElements: 2,
  //       TotalPages: 1,
  //       First: true,
  //       Last: true,
  //       Empty: false,
  //     },
  //   };

  //   return PageMapper.fromApiResult(mock, CorrespondenceMapper.toDomain);
  // }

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
      this.http.post<ApiResult<void>>(`${this.baseUrl}/transfer`, payload),
    );
  }

  /**
   * TODO: activar cuando el backend soporte respuesta granular por item.
   * Reemplazar transferAndReload por este método en el ViewModel.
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
      this.http.post<ApiResult<TransferResultDto>>(`${this.baseUrl}/transfer`, payload),
    );
    return ApiResultMapper.getData(response, TransferResultMapper.toDomain);
  }
}
