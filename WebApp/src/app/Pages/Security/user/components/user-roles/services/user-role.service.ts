import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../../../../../environments/environment';
import { PaginatedApiResult, ResultModel } from '../../../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../../../shared/adapters/result.adapter';
import { UserRoleModel, UserRoleUpsertDto } from '../models/user-role.model';

@Injectable({
  providedIn: 'root',
})
export class UserRoleService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.auth}`;
  private userRoleUrl = this.mainUrl + `/user-roles`;

  getAll(page?: number, size?: number) {
    let params = new HttpParams();

    if (page !== undefined) params = params.set('page', page);
    if (size !== undefined) params = params.set('size', size);

    return this.http.get<PaginatedApiResult<UserRoleModel>>(this.userRoleUrl, { params });
  }

  getById(id: number) {
    return this.http.get<ResultModel<any>>(`${this.userRoleUrl}/${id}`).pipe(map(ResultAdapter.unwrap));
  }

  add(userRole: UserRoleUpsertDto) {
    return this.http
      .post<ResultModel<UserRoleModel>>(`${this.userRoleUrl}`, userRole)
      .pipe(map(ResultAdapter.unwrap));
  }

  update(id: number, userRole: UserRoleUpsertDto) {
    return this.http
      .put<ResultModel<string>>(`${this.userRoleUrl}/${id}`, userRole)
      .pipe(map(ResultAdapter.unwrap));
  }

  delete(id: number) {
    return this.http.delete<ResultModel<string>>(`${this.userRoleUrl}/${id}`);
  }
}
