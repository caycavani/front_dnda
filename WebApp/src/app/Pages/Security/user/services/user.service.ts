import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { PaginatedApiResult, ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map } from 'rxjs';
import { UserModel, UserUpsertRequest } from '../models/user.model';
import { UserAdapter } from '../adapters/user.adapter';
import { PaginatedAdapter } from '../../../../shared/adapters/PaginatedAdapter';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.auth}`;
  private userUrl = this.mainUrl + `/users`;

  getAll(page?: number, size?: number) {
    let params = new HttpParams();

    if (page !== undefined) params = params.set('page', page);
    if (size !== undefined) params = params.set('size', size);

    return this.http
      .get<PaginatedApiResult<UserModel>>(this.userUrl, { params })
      .pipe(map((apiResp) => PaginatedAdapter.mapResult(apiResp, UserAdapter.fromApi)));
  }

  getById(id: number) {
    return this.http
      .get<ResultModel<UserModel>>(`${this.userUrl}/${id}`)
      .pipe(map(ResultAdapter.unwrap), map(UserAdapter.fromApi));
  }

  add(dependency: UserUpsertRequest) {
    return this.http
      .post<ResultModel<UserModel>>(`${this.userUrl}`, dependency)
      .pipe(map(ResultAdapter.unwrap), map(UserAdapter.fromApi));
  }

  update(dependency: UserUpsertRequest, id: number) {
    return this.http
      .put<ResultModel<string>>(`${this.userUrl}/${id}`, dependency)
      .pipe(map(ResultAdapter.unwrap), map(UserAdapter.fromApi));
  }

  delete(id: number) {
    return this.http.delete<ResultModel<string>>(`${this.userUrl}/${id}/inactivate`);
  }
}
