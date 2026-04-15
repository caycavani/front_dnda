export interface UserUpsertRequestDto {
  FullName?: string | null;

  LastName?: string | null;

  SecondLastName?: string | null;

  Username?: string | null;

  Password?: string | null;

  Email: string;

  CountryId?: number | null;

  DependencyId?: number | null;

  PositionId?: number | null;

  Status?: string | number | null;

  ExpirationDate?: string | null;
}
