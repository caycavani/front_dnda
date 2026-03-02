import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceDto } from '../dto/correspondence.dto';
import { CorrespondenceMapper } from '../mappers/correspondence.mapper';
import { environment } from 'environments/environment';

@Injectable({ providedIn: 'root' })
export class CorrespondenceHttpRepository implements CorrespondenceRepository {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.api.correspondenceManager}/correspondence`;

  async getAll(): Promise<Correspondence[]> {
    const response = await firstValueFrom(
      this.http.get<CorrespondenceDto[]>(`${this.url}/CorrespondenceList`),
    );

    return response.map(CorrespondenceMapper.toDomain);
  }

  async getById(id: number): Promise<Correspondence> {
    const response = await firstValueFrom(
      this.http.post<CorrespondenceDto>(`${this.url}/GetCorrespondenceByCorrespondenceId`, id),
    );

    return CorrespondenceMapper.toDomain(response);
  }

  async create(data: FormData): Promise<Correspondence> {
    const response = await firstValueFrom(
      this.http.post<CorrespondenceDto>(`${this.url}/Radication`, data),
    );

    return CorrespondenceMapper.toDomain(response);
  }

  async update(data: FormData): Promise<void> {
    await firstValueFrom(this.http.put<void>(`${this.url}/CorrespondenceUpdt`, data));
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }
}
