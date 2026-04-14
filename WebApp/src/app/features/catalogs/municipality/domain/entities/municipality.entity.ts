export interface Municipality {
  municipalityId:  number;
  departamentId:   number;
  name:            string;
  departamentName?: string;
  isoCode:         string;
  state:           number;
  stateName?:      string;
}
