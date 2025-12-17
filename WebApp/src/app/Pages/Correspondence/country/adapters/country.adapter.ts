import { CountryModel } from "../models/country.model";

export class CountryAdapter {
  static fromApi(api: any): CountryModel {
    return {
      countryId: api.CountryId,
      name: api.Name,
      isoCode: api.IsoCode,
      state: api.State,
      stateName: api.StateName,
    };
  }
}
