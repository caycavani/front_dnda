import { ResultModel } from '../models/result.model';

export class ResultAdapter {
  static unwrap<T>(result: ResultModel<T>): T {
    if (result.hasError || !result.data) {
      throw {
        status: result.statusCode,
        message: result.messages,
        exception: result.exceptionMessage,
      };
    }

    return result.data;
  }

  static unwrapList<T>(result: ResultModel<T[]>): T[] {
    if (result.hasError) {
      throw {
        status: result.statusCode,
        message: result.messages,
        exception: result.exceptionMessage,
      };
    }

    return result.data ?? [];
  }
}
