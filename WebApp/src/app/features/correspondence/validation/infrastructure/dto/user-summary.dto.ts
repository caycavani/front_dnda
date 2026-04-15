export interface UserSummaryDto {
  Id: number;
  FullName: string;
  Position: {
    Id: number;
    Name: string;
  };
}
