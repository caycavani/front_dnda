import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { CorrespondenceReportModel } from '../../../Correspondence/entries/models/correspondenceReport.model';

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
