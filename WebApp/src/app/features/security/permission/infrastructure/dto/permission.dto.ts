export interface PermissionDto {
  Id: number;
  ModuleId: number;
  Module: string;
  PermissionName: string;
  PermissionDescription: string;
  Path: string;
  HttpMethod: string;
  PermitAll: boolean;
}
