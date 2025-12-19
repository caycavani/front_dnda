import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { PaginatedApiResult, ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map } from 'rxjs';
import { PaginatedAdapter } from '../../../../shared/adapters/PaginatedAdapter'; 
import { CorrespondenceModel } from '../../models/correspondence.moodel';

@Injectable({
  providedIn: 'root',
})
export class CorrespondenceService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.correspondenceManager}`;
  private correspondenceUrl = this.mainUrl + `/correspondence`;
  
  getAll( ) {
    let params = new HttpParams();
    return this.http
      .get<CorrespondenceModel[]>(`${this.correspondenceUrl}/CorrespondenceList`)      
  }

  getById(id: number) {
    const finalURL = `${this.correspondenceUrl}/GetCorrespondenceByCorrespondenceId`;

    return this.http.post<ResultModel<CorrespondenceModel>>(finalURL,id)
    .pipe(map(ResultAdapter.unwrap));
  }

  add(correspondenceModel: CorrespondenceModel) {
    const finalURL = `${this.correspondenceUrl}/GetCorrespondenceByCorrespondenceId`;
    return this.http
      .post<ResultModel<CorrespondenceModel>>(finalURL, correspondenceModel)
      .pipe(map(ResultAdapter.unwrap));
  }

  // update(role: RoleModel, id: number) {
  //   return this.http
  //     .put<ResultModel<string>>(`${this.roleUrl}/${id}`, role)
  //     .pipe(map(ResultAdapter.unwrap));
  // }

  // delete(id: number) {
  //   return this.http.delete<ResultModel<string>>(`${this.roleUrl}/${id}`);
  // }
}
