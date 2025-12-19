import { PermissionModel } from "../models/permission.model";

export class PermissionAdapter {
  static fromApi(api: any): PermissionModel {
    return {
      id: api.Id,
      moduleId: api.ModuleId,
      module: api.Module,
      permissionName: api.PermissionName,
      permissionDescription: api.PermissionDescription,
      path: api.Path,
      httpMethod: api.HttpMethod,
      permitAll: api.PermitAll,
    };
  }
}
