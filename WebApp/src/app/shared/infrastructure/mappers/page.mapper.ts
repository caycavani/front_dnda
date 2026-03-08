import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { Page } from 'app/shared/domain/page';

export class PageMapper {
  static fromApi<T, D>(api: PaginatedApiResult<D>, mapFn: (dto: D) => T): Page<T> {
    return {
      items: api.Content.map(mapFn),
      page: api.PageNumber,
      size: api.PageSize,
      total: api.TotalElements,
    };
  }
}
