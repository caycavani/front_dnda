import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { PaginatedApiResult, ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map } from 'rxjs';
import { RolePermissionModel, RolePermissionUpsertRequest } from '../models/role-permission.model';

@Injectable({
  providedIn: 'root',
})
export class RolePermissionService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.auth}`;
  private userUrl = this.mainUrl + `/role-permissions`;

  getAll(page?: number, size?: number) {
    let params = new HttpParams();

    if (page !== undefined) params = params.set('page', page);
    if (size !== undefined) params = params.set('size', size);

    return this.http.get<PaginatedApiResult<RolePermissionModel>>(this.userUrl, { params });
  }

  getById(id: number) {
    return this.http.get<ResultModel<any>>(`${this.userUrl}/${id}`).pipe(map(ResultAdapter.unwrap));
  }

  add(dependency: RolePermissionUpsertRequest) {
    return this.http
      .post<ResultModel<RolePermissionModel>>(`${this.userUrl}`, dependency)
      .pipe(map(ResultAdapter.unwrap));
  }

  update(id: number, listPermissions: number[]) {
    return this.http
      .put<ResultModel<string>>(`${this.userUrl}/${id}`,listPermissions)
      .pipe(map(ResultAdapter.unwrap));
  }

  delete(id: number) {
    return this.http.delete<ResultModel<string>>(`${this.userUrl}/${id}`);
  }
}
