export interface ApiResult<T> {
  HasError: boolean;
  Messages: string;
  StatusCode: number;
  ExceptionMessage: string | null;
  Data: T;
}
