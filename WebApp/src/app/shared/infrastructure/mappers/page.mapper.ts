import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { Page } from 'app/shared/domain/page';

export class PageMapper {
  static fromApi<T, D>(api: PaginatedApiResult<D>, mapFn: (dto: D) => T): Page<T> {
    return {
      items: api.Items.map(mapFn),
      page: api.PageNumber,
      size: api.PageSize,
      total: api.TotalElements,
    };
  }

  static fromApiResult<T, D>(api: ApiResult<PaginatedApiResult<D>>, mapFn: (dto: D) => T): Page<T> {
    return PageMapper.fromApi(api.Data, mapFn);
  }
}
