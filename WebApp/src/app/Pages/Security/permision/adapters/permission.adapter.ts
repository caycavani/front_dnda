import { PermissionModel } from "../models/permission.model";

export class PermissionAdapter {
  static fromApi(api: any): PermissionModel {
    return {
      id: api.id,
      module: api.module,
      permissionName: api.permissionName,
      path: api.path,
      httpMethod: api.httpMethod,
      permitAll: api.permitAll,
    };
  }
}
