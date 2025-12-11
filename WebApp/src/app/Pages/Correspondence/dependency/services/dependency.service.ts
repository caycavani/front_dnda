import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map } from 'rxjs';
import { Dependency, DependencyUpsertRequest } from '../models/dependency.model';

@Injectable({
  providedIn: 'root',
})
export class DependencyService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.apiBaseUrl}`;
  private dependencyUrl = this.mainUrl + `/dependencies`;

  getAll() {
    return this.http
      .get<ResultModel<Dependency[]>>(`${this.dependencyUrl}`)
      .pipe(map(ResultAdapter.unwrapList));
  }

  getById(id: number) {
    return this.http
      .get<ResultModel<Dependency>>(`${this.dependencyUrl}/${id}`)
      .pipe(map(ResultAdapter.unwrap));
  }

  add(dependency: DependencyUpsertRequest) {
    return this.http
      .post<ResultModel<Dependency>>(`${this.dependencyUrl}`, dependency)
      .pipe(map(ResultAdapter.unwrap));
  }

  update(dependency: DependencyUpsertRequest, id: number) {
    return this.http
      .put<ResultModel<string>>(`${this.dependencyUrl}/${id}`, dependency)
      .pipe(map(ResultAdapter.unwrap));
  }

  delete(id: number) {
    return this.http
      .delete<ResultModel<string>>(`${this.dependencyUrl}/${id}`)
      .pipe(map(ResultAdapter.unwrap));
  }
}
