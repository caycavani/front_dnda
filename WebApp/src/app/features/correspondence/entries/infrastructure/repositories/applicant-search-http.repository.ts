import { inject, Injectable } from '@angular/core';
import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { environment } from 'environments/environment';
import { firstValueFrom } from 'rxjs';
import { Applicant } from '../../domain/entities/applicant';
import { ApplicantSummary } from '../../domain/entities/applicantSummary';
import {
  ApplicantSearchQuery,
  ApplicantSearchRepository,
} from '../../domain/repositories/applicant-search.repository';
import { ApplicantSearchDto } from '../dto/applicant-search.dto';
import { ApplicantSummaryDto } from '../dto/applicant-summary.dto';
import { ApplicantSearchMapper } from '../mappers/applicant-search.mapper';
import { ApplicantSummaryMapper } from '../mappers/applicant-summary.mapper';
import { HttpParams } from '@angular/common/http';

@Injectable()
export class ApplicantSearchHttpRepository implements ApplicantSearchRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/api/v1`;
  private readonly urlApplicants = `${environment.api.correspondenceManager}/api/v1/applicants`;
  private readonly urlCustomer = `${environment.api.correspondenceManager}/api/v1/customers`;

  // async search(query: ApplicantSearchQuery): Promise<ApplicantSummary[]> {
  //   await new Promise((resolve) => setTimeout(resolve, 3000));

  //   const mockData: ApplicantSummaryDto[] = [
  //     {
  //       Customer: {
  //         CustomerId: 28,
  //         DocumentType: 1,
  //         DocumentNumber: '123456789',
  //         Username: '123456789',
  //         Password: '',
  //         FailedLoginAttempts: 0,
  //       },
  //       CustomerData: {
  //         CustomerDataId: 1,
  //         CustomerId: 28,
  //         PersonType: 1,
  //         FirstName: 'Juan',
  //         LastName: 'Pérez',
  //         SecondLastName: 'Gómez',
  //         BusinessName: null, // <- persona natural
  //         Address: 'Calle 123 # 45-67',
  //         City: 'Bogotá',
  //         Phone: '3001234567',
  //         Email: 'juan.perez@email.com',
  //         State: 1,
  //       },
  //     },
  //     {
  //       Customer: {
  //         CustomerId: 29,
  //         DocumentType: 2,
  //         DocumentNumber: '900123456',
  //         Username: '900123456',
  //         Password: '',
  //         FailedLoginAttempts: 0,
  //       },
  //       CustomerData: {
  //         CustomerDataId: 2,
  //         CustomerId: 29,
  //         PersonType: 2,
  //         FirstName: null,
  //         LastName: null,
  //         SecondLastName: null,
  //         BusinessName: 'Empresa S.A.S', // <- persona jurídica
  //         Address: 'Carrera 7 # 32-10',
  //         City: 'Bogotá',
  //         Phone: '3109876543',
  //         Email: 'contacto@empresa.com',
  //         State: 1,
  //       },
  //     },
  //   ];

  //   const mockResponse: ApiResult<PaginatedApiResult<ApplicantSummaryDto>> = {
  //     HasError: false,
  //     Messages: 'Lista obtenida correctamente.',
  //     StatusCode: 200,
  //     ExceptionMessage: null,
  //     Data: {
  //       Items: mockData,
  //       PageNumber: 0,
  //       PageSize: 2147483647,
  //       TotalElements: 2,
  //       TotalPages: 1,
  //       First: true,
  //       Last: true,
  //       Empty: false,
  //     },
  //   };

  //   return ApiResultMapper.getDataList(
  //     { ...mockResponse, Data: mockResponse.Data.Items },
  //     ApplicantSummaryMapper.fromDto,
  //   );
  // }

  async search(query: ApplicantSearchQuery): Promise<ApplicantSummary[]> {
    let params = new HttpParams();
    if (query.documentType) params = params.set('documentType', query.documentType);
    if (query.documentNumber) params = params.set('documentNumber', query.documentNumber);
    if (query.fullName) params = params.set('firstName', query.fullName);

    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<ApplicantSummaryDto>>>(
        `${this.urlCustomer}/search`,
        { params },
      ),
    );

    return response.Data.Items.map((dto) => ApplicantSummaryMapper.fromDto(dto));
  }

  async getById(id: string): Promise<Applicant> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<ApplicantSearchDto>>(`${this.urlApplicants}/${id}`),
    );
    return ApiResultMapper.getData(response, ApplicantSearchMapper.toDomain);
  }
}
