export interface PermissionModel {
  id: number;
  moduleId: number;
  module: string;
  permissionName: string;
  permissionDescription: string;
  path: string;
  httpMethod: string;
  permitAll: boolean;
}

export interface PermissionGroup {
  moduleId: number;
  module: string;
  permissions: PermissionModel[];
}
