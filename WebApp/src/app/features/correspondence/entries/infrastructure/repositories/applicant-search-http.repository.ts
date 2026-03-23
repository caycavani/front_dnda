import { inject, Injectable } from '@angular/core';
import { HttpClientService } from 'app/core/api/http-client.service';
import {
  ApplicantSearchQuery,
  ApplicantSearchRepository,
} from '../../domain/repositories/applicant-search.repository';
import { environment } from 'environments/environment';
import { ApplicantSummary } from '../../domain/entities/applicantSummary';
import { HttpParams } from '@angular/common/http';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { ApplicantSummaryDto } from '../dto/applicant-summary.dto';
import { firstValueFrom } from 'rxjs';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { ApplicantSummaryMapper } from '../mappers/applicant-summary.mapper';
import { Applicant } from '../../domain/entities/applicant';
import { ApplicantSearchDto } from '../dto/applicant-search.dto';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { ApplicantSearchMapper } from '../mappers/applicant-search.mapper';

@Injectable()
export class ApplicantSearchHttpRepository implements ApplicantSearchRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/applicants`;

  async search(query: ApplicantSearchQuery): Promise<ApplicantSummary[]> {

    await new Promise((resolve) => setTimeout(resolve, 3000));

    const mockData: ApplicantSummaryDto[] = [
      {
        Kind: 'natural',
        ApplicantId: '1',
        DocumentType: '1',
        DocumentNumber: '1234567890',
        FirstName: 'Juan',
        FirstLastName: 'Pérez',
        SecondLastName: 'García',
        Address: 'Calle 123 # 45-67',
        City: '4',
        Phone: '3001234567',
        Fax: null,
        Email: 'juan.perez@email.com',
      },
      {
        Kind: 'legal',
        ApplicantId: '2',
        Nit: '900123456',
        CompanyName: 'Empresa S.A.S',
        Address: 'Carrera 7 # 32-10',
        City: '2',
        Phone: '3109876543',
        Fax: '2345678',
        Email: 'contacto@empresa.com',
      },
    ];

    const mockResponse: ApiResult<ApplicantSummaryDto[]> = {
      HasError: false,
      Messages: '',
      StatusCode: 200,
      ExceptionMessage: null,
      Data: mockData,
    };

    console.log('Mock:',mockResponse)

    return ApiResultMapper.getDataList(mockResponse, (dto) => ApplicantSummaryMapper.fromDto(dto));
  }

  // async search(query: ApplicantSearchQuery): Promise<ApplicantSummary[]> {
  //   let params = new HttpParams();
  //   if (query.documentNumber) params = params.set('documentNumber', query.documentNumber);
  //   if (query.fullName) params = params.set('fullName', query.fullName);
  //   if (query.firstLastName) params = params.set('firstLastName', query.firstLastName);
  //   if (query.pseudonym) params = params.set('pseudonym', query.pseudonym);

  //   const response = await firstValueFrom(
  //     this.http.get<ApiResult<ApplicantSummaryDto[]>>(`${this.url}/search`, {
  //       params,
  //     }),
  //   );

  //   return ApiResultMapper.getDataList(response, (dto) => ApplicantSummaryMapper.fromDto(dto));
  // }

  async getById(id: string): Promise<Applicant> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<ApplicantSearchDto>>(`${this.url}/${id}`),
    );
    return ApiResultMapper.getData(response, ApplicantSearchMapper.toDomain);
  }
}
