export interface CorrespondenceDto {
  CorrespondenceId: number;
  RadicationCode: string;
  StateInDays: string;
  AssignedToId: number | null;
  AssignedToIdName: string;
  State: number;
  StateName: string;
  RemitterId: number;
  RemitterIdName: string;
  Subject: string | null;
  DestinationDependencyId: number;
  DestinationDependencyIdName: string;
  ProcessTypeId: number;
  ProcessTypeIdName: string;
  CreatedDate: string;
  CreatedUser: number;
  UpdatedDate: string | null;
  UpdatedUser: number | null;
}
