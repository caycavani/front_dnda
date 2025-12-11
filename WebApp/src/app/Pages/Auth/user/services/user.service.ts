import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map } from 'rxjs';
import { User, UserUpsertRequest } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.apiBaseUrl}`;
  private userUrl = this.mainUrl + `/users`;

  getAll() {
    return this.http
      .get<ResultModel<User[]>>(`${this.userUrl}`)
      .pipe(map(ResultAdapter.unwrapList));
  }

  getById(id: number) {
    return this.http
      .get<ResultModel<User>>(`${this.userUrl}/${id}`)
      .pipe(map(ResultAdapter.unwrap));
  }

  add(dependency: UserUpsertRequest) {
    return this.http
      .post<ResultModel<User>>(`${this.userUrl}`, dependency)
      .pipe(map(ResultAdapter.unwrap));
  }

  update(dependency: UserUpsertRequest, id: number) {
    return this.http
      .put<ResultModel<string>>(`${this.userUrl}/${id}`, dependency)
      .pipe(map(ResultAdapter.unwrap));
  }

  delete(id: number) {
    return this.http
      .delete<ResultModel<string>>(`${this.userUrl}/${id}`)
      .pipe(map(ResultAdapter.unwrap));
  }
}
