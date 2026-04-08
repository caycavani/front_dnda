export interface CustomerDto {
  CustomerId: number;
  FullName: string;
  Username: string;
  Password: string;
  Email: string;
  FailedLoginAttempts: number;
  State: number;
  StateName: string | null;
}
