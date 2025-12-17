import { ResultModel } from '../models/result.model';

export class ResultAdapter {
  static unwrap<T>(result: ResultModel<T>): T {
    if (result.HasError || !result.Data) {
      throw {
        status: result.StatusCode,
        message: result.Messages,
        exception: result.ExceptionMessage,
      };
    }

    return result.Data;
  }

  static unwrapList<T>(result: ResultModel<T[]>): T[] {
    if (result.HasError) {
      throw {
        status: result.StatusCode,
        message: result.Messages,
        exception: result.ExceptionMessage,
      };
    }

    return result.Data ?? [];
  }
}
