import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { ResultModel } from '../../../../shared/models/result.model';
import { map, Observable } from 'rxjs';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { ProceTypeModel } from '../models/procesType.model';
import { ProceTypeAdapter } from '../adapters/procesType.adapter';

@Injectable({
  providedIn: 'root',
})
export class ProcesTypeService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.correspondenceManager}`;
  private countryUrl = this.mainUrl + `/ProcessTypes`;

  getAll(): Observable<ProceTypeModel[]> {
    const finalUrl = `${this.countryUrl}/ProcessTypeList`
    return this.http.get<ResultModel<ProceTypeModel[]>>(finalUrl).pipe(
      map(ResultAdapter.unwrapList),
      map((list) => list.map(ProceTypeAdapter.fromApi))
    );
  }

  // getById(id: number) {
  //   return this.http
  //     .post<ResultModel<ProceTypeModel>>(`${this.countryUrl}/GetCountryByCountryId`, id)
  //     .pipe(map(ResultAdapter.unwrap));
  // }

  // add(country: ProceTypeModel) {
  //   return this.http
  //     .post<ResultModel<ProceTypeModel>>(`${this.countryUrl}/CountryAdd`, country)
  //     .pipe(map(ResultAdapter.unwrap));
  // }

  // update(country: ProceTypeModel) {
  //   return this.http
  //     .put<ResultModel<string>>(`${this.countryUrl}/CountryUpdt`, country)
  //     .pipe(map(ResultAdapter.unwrap));
  // }

  // delete(id: number) {
  //   return this.http
  //     .delete<ResultModel<string>>(`${this.countryUrl}/CountryDelete/${id}`)
  //     .pipe(map(ResultAdapter.unwrap));
  // }
}
