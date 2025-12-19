import { ModuleModel } from '../models/module.model';

export class ModuleAdapter {
  static fromApi(api: any): ModuleModel {
    return {
      id: api.Id,
      name: api.Name,
      basePath: api.BasePath,
    };
  }
}
