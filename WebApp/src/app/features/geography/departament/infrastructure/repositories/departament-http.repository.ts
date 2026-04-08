import { inject, Injectable } from "@angular/core";
import { HttpClientService } from "app/core/api/http-client.service";
import { environment } from "environments/environment";
import { DepartamentRepository } from "../../domain/repositories/departament-repository";
import { Departament } from "../../domain/entities/departament";
import { firstValueFrom } from "rxjs";
import { DepartamentDto } from "../dto/departament.dto";
import { DepartamentMapper } from "../mappers/departament.mapper";

@Injectable({ providedIn: 'root' })
export class DepartamentHttpRepository implements DepartamentRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/departaments`;

  async getAll(): Promise<Departament[]> {
    const response = await firstValueFrom(this.http.get<DepartamentDto[]>(`${this.url}/DepartamentList`));

    return response.map(DepartamentMapper.fromDto);
  }

  async getById(id: number): Promise<Departament> {
    const dto = await firstValueFrom(
      this.http.post<DepartamentDto>(`${this.url}/GetDepartamentByDepartamentId`, id),
    );

    return DepartamentMapper.fromDto(dto);
  }

  async create(Departament: Departament): Promise<Departament> {
    const dto = await firstValueFrom(
      this.http.post<DepartamentDto>(`${this.url}/DepartamentAdd`, DepartamentMapper.toDto(Departament)),
    );

    return DepartamentMapper.fromDto(dto);
  }

  async update(Departament: Departament): Promise<void> {
    await firstValueFrom(this.http.put(`${this.url}/DepartamentUpdt`, DepartamentMapper.toDto(Departament)));
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`${this.url}/DepartamentDelete/${id}`));
  }
}
