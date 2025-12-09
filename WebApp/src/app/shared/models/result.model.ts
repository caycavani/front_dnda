export interface ResultModel<T> {
  hasError: boolean;
  messages?: string;
  statusCode: number;
  exceptionMessage?: string;
  data?: T;
}
