import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DependencyRepository } from '../../domain/repositories/dependency.repository';
import { Dependency } from '../../domain/entities/dependency.entity';
import { DependencyDto } from '../dto/dependency.dto';
import { HttpClientService } from 'app/core/api/http-client.service';
import { environment } from 'environments/environment';
import { DependencyMapper } from '../mappers/dependency.mapper';

@Injectable({ providedIn: 'root' })
export class DependencyHttpRepository implements DependencyRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/api/v1/dependencies`;

  async getAll(): Promise<Dependency[]> {
    const response = await firstValueFrom(this.http.get<DependencyDto[]>(this.url));

    return response.map(DependencyMapper.fromDto);
  }

  async getById(id: number): Promise<Dependency> {
    const dto = await firstValueFrom(this.http.get<DependencyDto>(`${this.url}/${id}`));

    return DependencyMapper.fromDto(dto);
  }

  async create(dependency: Dependency): Promise<Dependency> {
    const dto = await firstValueFrom(
      this.http.post<DependencyDto>(this.url, DependencyMapper.toDto(dependency)),
    );

    return DependencyMapper.fromDto(dto);
  }

  async update(id: number, dependency: Dependency): Promise<void> {
    await firstValueFrom(
      this.http.put<void>(`${this.url}/${id}`, DependencyMapper.toDto(dependency)),
    );
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete<void>(`${this.url}/${id}`));
  }
}
