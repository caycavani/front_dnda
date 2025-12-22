import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map } from 'rxjs';
import { CorrespondenceModel } from '../models/correspondence.moodel';
import { ResultModel } from '../../../../shared/models/result.model';

@Injectable({
  providedIn: 'root',
})
export class CorrespondenceService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.correspondenceManager}`;
  private correspondenceUrl = this.mainUrl + `/correspondence`;

  getAll() {
    let params = new HttpParams();
    return this.http.get<CorrespondenceModel[]>(`${this.correspondenceUrl}/CorrespondenceList`);
  }

  getByStatus(id: number) {
    const finalURL = `${this.correspondenceUrl}/GetReportFilters`;

    return this.http
      .post<ResultModel<CorrespondenceModel[]>>(finalURL, id)
      .pipe(map(ResultAdapter.unwrap));
  }

  getById(id: number) {
    const finalURL = `${this.correspondenceUrl}/GetCorrespondenceByCorrespondenceId`;

    return this.http
      .post<ResultModel<CorrespondenceModel>>(finalURL, id)
      .pipe(map(ResultAdapter.unwrap));
  }

  add(formData: FormData) {
    const url = `${this.correspondenceUrl}/Radication`;
    return this.http
      .post<ResultModel<CorrespondenceModel>>(url, formData)
      .pipe(map(ResultAdapter.unwrap));
  }

  update(formData: FormData) {
    const finalURL = `${this.correspondenceUrl}/CorrespondenceUpdt`;

    return this.http.put<ResultModel<string>>(finalURL, formData).pipe(map(ResultAdapter.unwrap));
  }
}
