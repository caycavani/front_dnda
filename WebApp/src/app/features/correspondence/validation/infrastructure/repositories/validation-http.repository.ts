import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { SessionService } from 'app/core/session/application/session.service';
import { Page } from 'app/shared/domain/page';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { CorrespondenceDto } from 'app/features/correspondence/_shared/infrastructure/dto/correspondence.dto';
import { CorrespondenceMapper } from 'app/features/correspondence/_shared/infrastructure/mappers/correspondence.mapper';
import { ValidationRepository } from '../../domain/repositories/validation.repository';

@Injectable()
export class ValidationHttpRepository implements ValidationRepository {
  private readonly http = inject(HttpClientService);
  private readonly session = inject(SessionService);
  private readonly baseUrl = `${environment.api.correspondenceManager}/correspondence`;
  private readonly boxUrl = `${environment.api.correspondenceManager}/correspondenceBox`;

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

  // async getAll(page: number, size: number): Promise<Page<Correspondence>> {
  //   const mock: ApiResult<PaginatedApiResult<CorrespondenceDto>> = {
  //     HasError: false,
  //     Messages: '',
  //     StatusCode: 200,
  //     ExceptionMessage: null,
  //     Data: {
  //       Items: [
  //         {
  //           CorrespondenceId: 15,
  //           RadicationCode: 'RAD-2026-0001',
  //           StateInDays: '3/10',
  //           AssignedToId: 1,
  //           AssignedToIdName: 'Juan',
  //           State: 1,
  //           StateName: 'Pendiente',
  //           RemitterId: 10,
  //           RemitterIdName: 'Juan Pérez',
  //           Subject: 'Solicitud de información sobre contratación',
  //           DestinationDependencyId: 4,
  //           DestinationDependencyIdName: 'Dirección Jurídica',
  //           ProcessTypeId: 3,
  //           ProcessTypeIdName: 'Derecho de Petición',
  //           CreatedDate: '2026-04-01T08:00:00',
  //           CreatedUser: 1,
  //           UpdatedDate: null,
  //           UpdatedUser: null,
  //         },
  //         {
  //           CorrespondenceId: 3,
  //           RadicationCode: 'RAD-2026-0002',
  //           StateInDays: '7/10',
  //           AssignedToId: 2,
  //           AssignedToIdName: 'Perez',
  //           State: 1,
  //           StateName: 'Pendiente',
  //           RemitterId: 11,
  //           RemitterIdName: 'EMPRESA DEMO S.A.S',
  //           Subject: 'Queja por demora en trámite',
  //           DestinationDependencyId: 2,
  //           DestinationDependencyIdName: 'Subdirección Administrativa',
  //           ProcessTypeId: 5,
  //           ProcessTypeIdName: 'Queja',
  //           CreatedDate: '2026-04-03T14:30:00',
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

  async accept(id: number): Promise<void> {
    const userId = parseInt(this.session.user()!.id, 10);
    await firstValueFrom(
      this.http.post<ApiResult<void>>(this.boxUrl, {
        Decision: 2, //aceptado enum
        CorrespondenceId: id,
        IsAccepted: true,
        Description: `Aceptado el ${new Date().toLocaleString()}`,
        UserId: userId,
      }),
    );
  }

  async reject(id: number, reason: string): Promise<void> {
    await firstValueFrom(
      this.http.post<ApiResult<void>>(this.boxUrl, {
        Decision: 3, //rechado de acuerdo al enum
        CorrespondenceId: id,
        IsAccepted: false,
        Description: `Rechazado por motivo de: ${reason} el ${new Date().toLocaleString()}`,
      }),
    );
  }
}
