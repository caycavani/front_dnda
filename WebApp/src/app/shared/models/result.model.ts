export interface ResultModel<T> {
  HasError: boolean;
  Messages?: string;
  StatusCode: number;
  ExceptionMessage?: string;
  Data?: T;
}

export interface PaginatedApiResult<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
