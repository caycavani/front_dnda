export interface PaginatedApiResult<T> {
  Content: T[];
  PageNumber: number;
  PageSize: number;
  TotalElements: number;
  TotalPages: number;
  First: boolean;
  Last: boolean;
  Empty: boolean;
}
