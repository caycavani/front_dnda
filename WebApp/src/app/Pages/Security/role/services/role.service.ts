import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { PaginatedApiResult, ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map } from 'rxjs';
import { PaginatedAdapter } from '../../../../shared/adapters/PaginatedAdapter';
import { RoleModel } from '../models/role.model';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.auth}`;
  private roleUrl = this.mainUrl + `/roles`;
  
  getAll(page?: number, size?: number) {
    let params = new HttpParams();

    if (page !== undefined) params = params.set('page', page);
    if (size !== undefined) params = params.set('size', size);

    return this.http
      .get<any>(this.roleUrl, { params })
      .pipe(map((apiResp) => PaginatedAdapter.mapResult<RoleModel>(apiResp, (r) => r)));
  }

  getById(id: number) {
    return this.http.get<ResultModel<any>>(`${this.roleUrl}/${id}`).pipe(map(ResultAdapter.unwrap));
  }

  add(role: RoleModel) {
    return this.http
      .post<ResultModel<RoleModel>>(`${this.roleUrl}`, role)
      .pipe(map(ResultAdapter.unwrap));
  }

  update(role: RoleModel, id: number) {
    return this.http
      .put<ResultModel<string>>(`${this.roleUrl}/${id}`, role)
      .pipe(map(ResultAdapter.unwrap));
  }

  delete(id: number) {
    return this.http.delete<ResultModel<string>>(`${this.roleUrl}/${id}`);
  }
}
