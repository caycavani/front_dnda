import { CustomerModel } from '../models/customer.model';

export class CustomerAdapter {
  static fromApi(api: any): CustomerModel {
    return {
      CustomerId: api.CustomerId,
      FullName: api.FullName,
      Username: api.Username,
      Password: api.Password,
      Email: api.Email,
      FailedLoginAttempts: api.FailedLoginAttempts,
      State: api.State,
      StateName: api.StateName,
    };
  }
}
