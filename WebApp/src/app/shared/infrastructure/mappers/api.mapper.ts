import { ApiResult } from 'app/core/api/contracts/api-result';

export class ApiResultMapper {
  static getData<T, D>(result: ApiResult<D>, mapFn: (dto: D) => T): T {
    return mapFn(result.Data);
  }
}
