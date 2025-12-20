export interface ProceTypeModel {
  ProcessTypeId: number;
  Name: string;
  Description: string;
  State: number;
  StateName: null;
  DaysTypes: number;
  DaysTypesName: null;
  HasResponse: boolean;
  IsRegistry: boolean;
  ResponseTimeInDays: number;
}
