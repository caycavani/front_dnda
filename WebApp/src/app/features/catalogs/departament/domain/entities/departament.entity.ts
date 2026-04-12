export interface Departament {
  departamentId: number;
  countryId:     number;
  name:          string;
  countryName?:  string;
  isoCode:       string;
  state:         boolean;
  stateName?:    string;
}
