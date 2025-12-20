export interface CustomerModel {
  CustomerId: number;
  FullName: string;
  Username: string;
  Password: string;
  Email: string;
  FailedLoginAttempts: number;
  State: number;
  StateName: null;
}
