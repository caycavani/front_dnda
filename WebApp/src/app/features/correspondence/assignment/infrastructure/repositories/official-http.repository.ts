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

@Injectable()
export class OfficialHttpRepository implements OfficialRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.correspondenceManager}`;

  async getAll(dependencyId: number): Promise<Official[]> {
    // TODO: confirmar con backend que GET /users/summary?dependencyId responde correctamente.
    // Activar la llamada real quitando el comentario de abajo y eliminando el mock.
    //
    // const response = await firstValueFrom(
    //   this.http.get<ApiResult<OfficialDto[]>>(`${this.baseUrl}/users/summary`, {
    //     params: { dependencyId },
    //   }),
    // );
    // return ApiResultMapper.getDataList(response, OfficialMapper.toDomain);

    void dependencyId; // usado cuando se active la llamada real
    const mock: ApiResult<OfficialDto[]> = {
      HasError: false,
      Messages: '',
      StatusCode: 200,
      ExceptionMessage: null,
      Data: [
        {
          Id: 1,
          FullName: 'Ana Gómez',
          Position: { Id: 1, Name: 'Jefe de Dependencia' },
        },
        {
          Id: 2,
          FullName: 'Luis Herrera',
          Position: { Id: 2, Name: 'Profesional Universitario' },
        },
        {
          Id: 3,
          FullName: 'María Rodríguez',
          Position: { Id: 3, Name: 'Auxiliar Administrativo' },
        },
      ],
    };

    return ApiResultMapper.getDataList(mock, OfficialMapper.toDomain);
  }
}
