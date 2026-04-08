import { ApiResult } from 'app/core/api/contracts/api-result';

export class ApiResultMapper {
  static getData<T, D>(result: ApiResult<D>, mapFn: (dto: D) => T): T {
    return mapFn(result.Data);
  }

  static getDataList<T, D>(result: ApiResult<D[]>, mapFn: (dto: D) => T): T[] {
    if (!result.Data || !Array.isArray(result.Data)) return [];
    return result.Data.map(mapFn);
  }
}
