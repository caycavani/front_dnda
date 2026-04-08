import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { CorrespondenceDto } from '../dto/correspondence.dto';
import { CorrespondenceMapper } from '../mappers/correspondence.mapper';
import { CorrespondenceEntryMapper } from '../mappers/correspondence-entry.mapper';
import { CorrespondenceDetail } from '../../domain/entities/correspondence-detail';
import { CorrespondenceDetailDto } from '../dto/correspondence-detail.dto';
import { CorrespondenceDetailMapper } from '../mappers/correspondence-detail.mapper';

@Injectable()
export class CorrespondenceHttpRepository implements CorrespondenceRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/correspondence`;

  async createTwo(request: CorrespondenceRequest): Promise<Correspondence> {
    const formData = CorrespondenceEntryMapper.toFormData(request);

    // Log temporal para verificar
    console.log('--- FormData entries ---');
    formData.forEach((value, key) => {
      if (value instanceof File) {
        console.log(key, '→ File:', value.name, value.size, 'bytes');
      } else {
        console.log(key, '→', value);
      }
    });
    console.log('------------------------');

    const response = (
      await firstValueFrom(this.http.post<ApiResult<Correspondence>>(this.url, formData))
    ).Data;
    return response;
  }

  async updateTwo(id: number, request: CorrespondenceRequest): Promise<void> {
    const formData = CorrespondenceEntryMapper.toFormData(request);
    formData.append('CorrespondenceId', String(id));
    await firstValueFrom(this.http.put<ApiResult<void>>(`${this.url}/${id}`, formData));
  }

  async getAll(page: number, size: number): Promise<Page<Correspondence>> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<CorrespondenceDto>>>(`${this.url}`, {
        params: { page, size },
      }),
    );

    return PageMapper.fromApiResult(response, CorrespondenceMapper.toDomain);
  }

  // async getEditById(id: number): Promise<CorrespondenceDetail> {
  //   const response = await firstValueFrom(
  //     this.http.get<ApiResult<CorrespondenceDetailDto>>(`${this.url}/${id}`),
  //   );

  //   return ApiResultMapper.getData(response, CorrespondenceDetailMapper.fromDto);
  // }

  async getEditById(id: number): Promise<CorrespondenceDetail> {
    const mock: ApiResult<CorrespondenceDetailDto> = {
      HasError: false,
      Messages: '',
      StatusCode: 200,
      ExceptionMessage: null,
      Data: {
        Id: id,
        Request: {
          RequesterType: '2',
          RepresentativeQuality: '2',
          ProcessTypeId: '3',
          CorrespondenceType: '0',
          Dependency: '4',
          ReceptionMedium: '2',
          RadicationCode: 'RAD-2026-0001',
          Subject: 'Solicitud de información institucional',
          Description: 'La empresa solicita información sobre el proceso de contratación.',
          WebPage: 'https://empresa.com',
        },
        Applicant: {
          NaturalPerson: null,
          LegalPerson: {
            Nit: '900123456',
            CompanyName: 'EMPRESA DEMO S.A.S',
          },
          Anonymous: null,
          Contact: {
            Address: 'Carrera 10 #20-30',
            City: '2',
            Phone: '6011234567',
            Fax: '',
            Email: 'contacto@empresa.com',
          },
        },
        FileData: [
          {
            DocumentType: {
              Id: 1,
              Name: 'PDF',
            },
            ContentType: 'application/pdf',
            DocumentName: 'documento.pdf',
            Size: '2000000',
            Url: 'https://archiv.dnda',
          },
          {
            DocumentType: {
              Id: 2,
              Name: 'Informe',
            },
            ContentType: 'application/pdf',
            DocumentName: 'documento.pdf',
            Size: '3000000',
            Url: 'https://archiv.dnda2',
          },
        ],
        PhysicalDocuments: [
          {
            DocumentType: {
              Id: 1,
              Name: 'PDF',
            },
            Quantity: 9,
            Description: 'Carta requisitoria de finanzas',
          },
          {
            DocumentType: {
              Id: 1,
              Name: 'PDF',
            },
            Quantity: 1,
            Description: 'Fotos del Proyecto',
          },
        ],
        Observations: 'Documentación enviada por la empresa.',
      },
    };

    return ApiResultMapper.getData(mock, CorrespondenceDetailMapper.fromDto);
  }

  async getById(id: number): Promise<Correspondence> {
    const response = await firstValueFrom(
      this.http.post<ApiResult<CorrespondenceDto>>(`${this.url}/${id}`, id),
    );

    return ApiResultMapper.getData(response, CorrespondenceMapper.toDomain);
  }

  async create(data: FormData): Promise<Correspondence> {
    const response = await firstValueFrom(
      this.http.post<ApiResult<CorrespondenceDto>>(this.url, data),
    );
    return ApiResultMapper.getData(response, CorrespondenceMapper.toDomain);
  }

  async update(data: FormData): Promise<void> {
    await firstValueFrom(this.http.put<void>(`${this.url}/CorrespondenceUpdt`, data));
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }

  async searchMailbox(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    const response = await firstValueFrom(
      this.http.get<CorrespondenceDto[]>(`${this.url}/mailbox`, {
        params: {
          field,
          value,
        },
      }),
    );

    return response.map((dto) => CorrespondenceMapper.toDomain(dto));
  }

  async getByStatus(status: number): Promise<Correspondence[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<CorrespondenceDto[]>>(`${this.url}/report/${status}`),
    );

    return ApiResultMapper.getDataList(response, CorrespondenceMapper.toDomain);
  }
}
