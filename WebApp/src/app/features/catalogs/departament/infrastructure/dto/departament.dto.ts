export interface DepartamentResponseDto {
  DepartamentId: number;
  CountryId:     number;
  Name:          string;
  CountryName?:  string;
  IsoCode:       string;
  State:         boolean;
  StateName?:    string;
}

export interface DepartamentRequestDto {
  departamentId?: number;
  countryId:      number;
  name:           string;
  isoCode:        string;
  state:          boolean;
}
