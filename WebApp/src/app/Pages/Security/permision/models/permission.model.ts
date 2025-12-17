export interface PermissionModel {
  id: number;
  module: string;
  permissionName: string;
  path: string;
  httpMethod: string;
  permitAll: boolean;
}
