import { RoleModel, RoleStatus } from '../models/role.model';

export class RoleAdapter {
  static fromApi(api: any): RoleModel {
    return {
      Id: api.Id,
      Name: api.Name,
      Description: api.Description,
      State: RoleAdapter.mapStatus(api.State),
    };
  }

  private static mapStatus(state: boolean): RoleStatus {
    return state ? 'Active' : 'Inactive';
  }
}
