import { ProceTypeModel } from "../models/procesType.model";

export class ProceTypeAdapter {
  static fromApi(api: any): ProceTypeModel {
    return {
        ProcessTypeId: api.ProcessTypeId,
        Name: api.Name,
        Description: api.Description,
        State: api.State,
        StateName: api.StateName,
        DaysTypes: api.DaysTypes,
        DaysTypesName: api.DaysTypesName,
        HasResponse: api.HasResponse,
        IsRegistry: api.IsRegistry,
        ResponseTimeInDays: api.ResponseTimeInDays
    };
  }
}
