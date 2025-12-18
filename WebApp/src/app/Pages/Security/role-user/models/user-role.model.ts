export interface UserRoleModel {
  id: number;
  IdUser: string;
  User: string;
  IdRol: string;
  Role: string;
  State: boolean;
}

export interface UserRoleUpsertDto {
  UserId: number;
  RolId: number;
  State?: boolean;
}
