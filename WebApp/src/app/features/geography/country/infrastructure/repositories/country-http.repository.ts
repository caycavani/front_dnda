import { inject, Injectable } from "@angular/core";
import { CountryRepository } from "../../domain/repositories/country.repository";
import { HttpClientService } from "app/core/api/http-client.service";
import { environment } from "environments/environment";
import { Country } from "../../domain/entities/country";
import { firstValueFrom } from "rxjs";
import { CountryDto } from "../dto/country.dto";
import { CountryMapper } from "../mappers/country.mapper";

@Injectable({ providedIn: 'root' })
export class CountryHttpRepository implements CountryRepository {

  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/countries`;

  async getAll(): Promise<Country[]> {
    const response = await firstValueFrom(
      this.http.get<CountryDto[]>(`${this.url}/CountryList`)
    );

    return response.map(CountryMapper.fromDto);
  }

  async getById(id: number): Promise<Country> {
    const dto = await firstValueFrom(
      this.http.post<CountryDto>(`${this.url}/GetCountryByCountryId`, id)
    );

    return CountryMapper.fromDto(dto);
  }

  async create(country: Country): Promise<Country> {
    const dto = await firstValueFrom(
      this.http.post<CountryDto>(`${this.url}/CountryAdd`, CountryMapper.toDto(country))
    );

    return CountryMapper.fromDto(dto);
  }

  async update(country: Country): Promise<void> {
    await firstValueFrom(
      this.http.put(`${this.url}/CountryUpdt`, CountryMapper.toDto(country))
    );
  }

  async delete(id: number): Promise<void> {
    await firstValueFrom(
      this.http.delete(`${this.url}/CountryDelete/${id}`)
    );
  }
}