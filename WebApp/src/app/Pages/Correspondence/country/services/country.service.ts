import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { ResultModel } from '../../../../shared/models/result.model';
import { map, Observable } from 'rxjs';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { CountryModel } from '../models/country.model';
import { CountryAdapter } from '../adapters/country.adapter';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.correspondenceManager}`;
  private countryUrl = this.mainUrl + `/Countries`;

  getAll(): Observable<CountryModel[]> {
    return this.http.get<ResultModel<CountryModel[]>>(`${this.countryUrl}/CountryList`).pipe(
      map(ResultAdapter.unwrapList),
      map((list) => list.map(CountryAdapter.fromApi))
    );
  }

  getById(id: number) {
    return this.http
      .post<ResultModel<CountryModel>>(`${this.countryUrl}/GetCountryByCountryId`, id)
      .pipe(map(ResultAdapter.unwrap));
  }

  add(country: CountryModel) {
    return this.http
      .post<ResultModel<CountryModel>>(`${this.countryUrl}/CountryAdd`, country)
      .pipe(map(ResultAdapter.unwrap));
  }

  update(country: CountryModel) {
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
