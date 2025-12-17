import { PaginatedApiResult } from '../models/result.model';

export class PaginatedAdapter {
  static mapResult<T>(api: any, mapper: (item: any) => T): PaginatedApiResult<T> {
    return {
      content: api.Content.map(mapper),
      pageNumber: api.PageNumber,
      pageSize: api.PageSize,
      totalElements: api.TotalElements,
      totalPages: api.TotalPages,
      first: api.First,
      last: api.Last,
      empty: api.Empty,
    };
  }
}
