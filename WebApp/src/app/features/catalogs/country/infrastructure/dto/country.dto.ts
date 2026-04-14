export interface CountryResponseDto {
  CountryId:  number;
  Name:       string;
  IsoCode:    string;
  State:      number;
  StateName?: string;
}

export interface CountryRequestDto {
  countryId?: number;
  name:       string;
  isoCode:    string;
  state:      number;
  stateName?: string;
}
