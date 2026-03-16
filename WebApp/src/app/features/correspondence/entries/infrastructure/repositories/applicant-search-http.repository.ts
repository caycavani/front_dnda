import { inject, Injectable } from "@angular/core";
import { HttpClientService } from "app/core/api/http-client.service";
import { ApplicantSearchQuery, ApplicantSearchRepository } from "../../domain/repositories/applicant-search.repository";
import { environment } from "environments/environment";
import { ApplicantSummary } from "../../domain/entities/applicantSummary";
import { HttpParams } from "@angular/common/http";
import { ApiResult } from "app/core/api/contracts/api-result";
import { PaginatedApiResult } from "app/core/api/contracts/paginated-api-result";
import { ApplicantSummaryDto } from "../dto/applicant-summary.dto";
import { firstValueFrom } from "rxjs";
import { PageMapper } from "app/shared/infrastructure/mappers/page.mapper";
import { ApplicantSummaryMapper } from "../mappers/applicant-summary.mapper";
import { Applicant } from "../../domain/entities/applicant";
import { ApplicantSearchDto } from "../dto/applicant-search.dto";
import { ApiResultMapper } from "app/shared/infrastructure/mappers/api.mapper";
import { ApplicantSearchMapper } from "../mappers/applicant-search.mapper";

@Injectable()
export class ApplicantSearchHttpRepository implements ApplicantSearchRepository {
  private readonly http = inject(HttpClientService);
  private readonly url = `${environment.api.correspondenceManager}/applicants`;

  async search(query: ApplicantSearchQuery): Promise<ApplicantSummary[]> {
    let params = new HttpParams();
    if (query.documentNumber) params = params.set('documentNumber', query.documentNumber);
    if (query.firstName) params = params.set('firstName', query.firstName);
    if (query.firstLastName) params = params.set('firstLastName', query.firstLastName);
    if (query.pseudonym) params = params.set('pseudonym', query.pseudonym);

    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<ApplicantSummaryDto>>>(`${this.url}/search`, {
        params,
      }),
    );
    return PageMapper.fromApiResult(response, ApplicantSummaryMapper.toDomain).items;
  }

  async getById(id: string): Promise<Applicant> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<ApplicantSearchDto>>(`${this.url}/${id}`),
    );
    return ApiResultMapper.getData(response, ApplicantSearchMapper.toDomain);
  }
}
