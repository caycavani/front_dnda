import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../environments/environment";
import { PaginatedApiResult, ResultModel } from "../../../../shared/models/result.model";
import { map } from "rxjs";
import { PaginatedAdapter } from "../../../../shared/adapters/PaginatedAdapter";
import { ResultAdapter } from "../../../../shared/adapters/result.adapter";
import { ModuleModel } from "../models/module.model";
import { ModuleAdapter } from "../adapters/module.adapter";

@Injectable({
  providedIn: 'root',
})
export class ModuleService {
  private http = inject(HttpClient);


  private mainUrl = `${environment.api.auth}`;
  private moduleUrl = this.mainUrl + `/modules`;

  getAll(page?: number, size?: number) {
    let params = new HttpParams();

    if (page !== undefined) params = params.set('page', page);
    if (size !== undefined) params = params.set('size', size);

    return this.http
      .get<PaginatedApiResult<ModuleModel>>(this.moduleUrl, { params })
      .pipe(map((apiResp) => PaginatedAdapter.mapResult(apiResp, ModuleAdapter.fromApi)));
  }

  getById(id: number) {
    return this.http
      .get<ResultModel<ModuleModel>>(`${this.moduleUrl}/${id}`)
      .pipe(map(ResultAdapter.unwrap), map(ModuleAdapter.fromApi));
  }

}
