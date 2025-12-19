import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { PaginatedApiResult, ResultModel } from '../../../../shared/models/result.model';
import { ResultAdapter } from '../../../../shared/adapters/result.adapter';
import { map } from 'rxjs';
import { PaginatedAdapter } from '../../../../shared/adapters/PaginatedAdapter';
import { CorrespondenceReportModel } from '../../../Correspondence/models/correspondenceReport.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private http = inject(HttpClient);

  private mainUrl = `${environment.api.correspondenceManager}`;
  private correspondenceUrl = this.mainUrl + `/correspondence`;

  getAll() {
    return this.http.get<CorrespondenceReportModel>(`${this.correspondenceUrl}/CorrespondenceReport`)
  }

}
