import { inject, Injectable } from "@angular/core";
import { HttpClientService } from "app/core/api/http-client.service";
import { environment } from "environments/environment";
import { firstValueFrom } from "rxjs";
import { MunicipalityRepository } from "../../domain/repositories/municipality-repository";
import { Municipality } from "../../domain/entities/municipality";
import { MunicipalityDto } from "../dto/municipality.dto";
import { MunicipalityMapper } from "../mappers/municipality.mapper";

@Injectable({ providedIn: 'root' })
export class MunicipalityHttpRepository implements MunicipalityRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/municipalitys`;

  async getAll(): Promise<Municipality[]> {
    const response = await firstValueFrom(this.http.get<MunicipalityDto[]>(`${this.url}/MunicipalityList`));

    return response.map(MunicipalityMapper.fromDto);
  }

  async getById(id: number): Promise<Municipality> {
    const dto = await firstValueFrom(
      this.http.post<MunicipalityDto>(`${this.url}/GetMunicipalityByMunicipalityId`, id),
    );

    return MunicipalityMapper.fromDto(dto);
  }

  async create(Municipality: Municipality): Promise<Municipality> {
    const dto = await firstValueFrom(
      this.http.post<MunicipalityDto>(`${this.url}/MunicipalityAdd`, MunicipalityMapper.toDto(Municipality)),
    );

    return MunicipalityMapper.fromDto(dto);
  }

  async update(Municipality: Municipality): Promise<void> {
    await firstValueFrom(this.http.put(`${this.url}/MunicipalityUpdt`, MunicipalityMapper.toDto(Municipality)));
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.url}/MunicipalityDelete/${id}`));
  }
}
