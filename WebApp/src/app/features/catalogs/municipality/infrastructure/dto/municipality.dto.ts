export interface MunicipalityResponseDto {
  MunicipalityId:   number;
  DepartamentId:    number;
  Name:             string;
  DepartamentName?: string;
  IsoCode:          string;
  State:            number;
  StateName?:       string;
}

export interface MunicipalityRequestDto {
  municipalityId?: number;
  departamentId:   number;
  name:            string;
  isoCode:         string;
  state:           number;
}
