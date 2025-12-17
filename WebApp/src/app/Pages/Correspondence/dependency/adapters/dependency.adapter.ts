import { DependencyModel } from "../models/dependency.model";

export class DependencyAdapter {
  static fromApi(api: any): DependencyModel {
    return {
      dependencyId: api.DependencyId,
      name: api.Name,
      code: api.Code,
    };
  }
}
