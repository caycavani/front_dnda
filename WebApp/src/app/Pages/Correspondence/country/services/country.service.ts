import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { ResultModel } from '../../../../shared/models/result.model';
import { map } from 'rxjs';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { Country } from '../models/country.model';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.apiBaseUrl}`;
  private countryUrl = this.mainUrl + `/Countries`;

  getAll() {
    return this.http
      .get<ResultModel<Country[]>>(`${this.countryUrl}/CountryList`)
      .pipe(map(ResultAdapter.unwrapList));
  }

  getById(id: number) {
    return this.http
      .post<ResultModel<Country>>(`${this.countryUrl}/GetCountryByCountryId`, id)
      .pipe(map(ResultAdapter.unwrap));
  }

  add(country: Country) {
    return this.http
      .post<ResultModel<Country>>(`${this.countryUrl}/CountryAdd`, country)
      .pipe(map(ResultAdapter.unwrap));
  }

  update(country: Country) {
    return this.http
      .put<ResultModel<string>>(`${this.countryUrl}/CountryUpdt`, country)
      .pipe(map(ResultAdapter.unwrap));
  }

  delete(id: number) {
    return this.http
      .delete<ResultModel<string>>(`${this.countryUrl}/CountryDelete/${id}`)
      .pipe(map(ResultAdapter.unwrap));
  }
}
