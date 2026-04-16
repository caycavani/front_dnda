import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ProcessTypeRepository } from '../../domain/repositories/process-type.repository';
import { ProcessType } from '../../domain/entities/process-type.entity';
import { ProcessTypeDto } from '../dto/process-type.dto';
import { ProcessTypeMapper } from '../mappers/process-type.mapper';
import { HttpClientService } from 'app/core/api/http-client.service';
import { environment } from 'environments/environment';

@Injectable({ providedIn: 'root' })
export class ProcessTypeHttpRepository implements ProcessTypeRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/api/v1/ProcessTypes/ProcessTypeList`;

  async getAll(): Promise<ProcessType[]> {
    const response = await firstValueFrom(this.http.get<ProcessTypeDto[]>(this.url));

    return response.map(ProcessTypeMapper.fromDto);
  }
}
