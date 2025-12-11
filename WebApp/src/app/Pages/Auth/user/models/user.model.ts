export interface User {
  id: number;
  fullName: string;
  userName: string;
  email: string;
  countryId: number;
  dependencyId: number;
  status: string;
}

export interface UserUpsertRequest {
  firstName: string | null;
  secondName: string | null;
  lastName: string | null;
  secondLastName: string | null;
  username: string | null;
  password: string | null;
  email: string | null;
  countryId: number | null;
  dependencyId: number | null;
  status: number | null;
  expirationDate: string | null;
}
