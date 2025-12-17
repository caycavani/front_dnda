import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map, Observable } from 'rxjs';
import { DependencyModel, DependencyUpsertRequest } from '../models/dependency.model';
import { DependencyAdapter } from '../adapters/dependency.adapter';

@Injectable({
  providedIn: 'root',
})
export class DependencyService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.correspondenceManager}`;
  private dependencyUrl = this.mainUrl + `/dependencies`;

  getAll(): Observable<DependencyModel[]> {
    return this.http.get<ResultModel<DependencyModel[]>>(this.dependencyUrl).pipe(
      map(ResultAdapter.unwrapList),
      map((list) => list.map(DependencyAdapter.fromApi))
    );
  }

  getById(id: number) {
    return this.http
      .get<ResultModel<DependencyModel>>(`${this.dependencyUrl}/${id}`)
      .pipe(map(ResultAdapter.unwrap));
  }

  add(dependency: DependencyUpsertRequest) {
    return this.http
      .post<ResultModel<DependencyModel>>(`${this.dependencyUrl}`, dependency)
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
