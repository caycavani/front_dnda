export interface UserProfileDto {
  Id: number;
  FullName: string;
  LastName: string;
  SecondLastName: string | null;
  Username: string;
  Position: { Name: string } | null;
}
