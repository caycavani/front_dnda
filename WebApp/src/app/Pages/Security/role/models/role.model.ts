export interface RoleModel {
  Id?: number;
  Name: string;
  Description: string;
  State: string;
}

export interface RoleRefDto {
    Id:   number;
    Name: string;
}

export type RoleStatus = 'Active' | 'Inactive' | 'Blocked';
