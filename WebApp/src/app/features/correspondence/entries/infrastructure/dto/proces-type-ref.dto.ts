export interface ProcesTypeRefDto {
  ProcessTypeId: number;
  Name: string;
  Description: string;
  State: number;
  StateName: string | null;
  DaysTypes: number;
  DaysTypesName: string | null;
  HasResponse: boolean;
  IsRegistry: boolean;
  ResponseTimeInDays: number;
}
