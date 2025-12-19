import { UserModel } from '../models/user.model';

export class UserAdapter {
  static fromApi(api: any): UserModel {
    return {
      id: api.Id,
      fullName: api.fullName,
      lastName: api.lastName,
      secondLastName: api.secondLastName,
      userName: api.Username,
      email: api.Email,
      status: api.Status,

      country: {
        id: api.Country.Id,
        name: api.Country.Name,
      },

      dependency: api.Dependency
        ? {
            id: api.Dependency.Id,
            name: api.Dependency.Name,
          }
        : null,

      role: api.Role
        ? {
            Id: api.Role.Id,
            Name: api.Role.Name,
          }
        : null,
    };
  }
}
