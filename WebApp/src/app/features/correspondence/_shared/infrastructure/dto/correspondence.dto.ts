export interface CorrespondenceDto {
  CorrespondenceId: number;
  RadicationCode: string;
  StateInDays:               string | null;
  AssignedToId:              number | null;
  AssignedToIdName:          string | null;
  State:                     number;
  StateName:                 string | null;
  RemitterId:                number;
  RemitterIdName:            string | null;
  Subject:                   string | null;
  DestinationDependencyId:   number;
  DestinationDependencyIdName: string | null;
  ProcessTypeId:             number;
  ProcessTypeIdName:         string | null;
  CreatedDate:               string;
  CreatedUser:               number;
  UpdatedDate:               string | null;
  UpdatedUser:               number | null;
}
