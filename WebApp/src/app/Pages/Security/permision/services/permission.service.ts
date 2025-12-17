import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../environments/environment";
import { PaginatedApiResult, ResultModel } from "../../../../shared/models/result.model";
import { PermissionModel } from "../models/permission.model";
import { map } from "rxjs";
import { PaginatedAdapter } from "../../../../shared/adapters/PaginatedAdapter";
import { PermissionAdapter } from "../adapters/permission.adapter";
import { ResultAdapter } from "../../../../shared/adapters/result.adapter";

@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  private http = inject(HttpClient);


  private mainUrl = `${environment.api.auth}`;
  private PermissionUrl = this.mainUrl + `/permissions`;

  getAll(page?: number, size?: number) {
    let params = new HttpParams();

    if (page !== undefined) params = params.set('page', page);
    if (size !== undefined) params = params.set('size', size);

    return this.http
      .get<PaginatedApiResult<PermissionModel>>(this.PermissionUrl, { params })
      .pipe(map((apiResp) => PaginatedAdapter.mapResult(apiResp, PermissionAdapter.fromApi)));
  }

  getById(id: number) {
    return this.http
      .get<ResultModel<PermissionModel>>(`${this.PermissionUrl}/${id}`)
      .pipe(map(ResultAdapter.unwrap), map(PermissionAdapter.fromApi));
  }

}
