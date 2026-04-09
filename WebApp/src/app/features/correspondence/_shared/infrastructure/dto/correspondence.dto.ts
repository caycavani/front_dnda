export interface CorrespondenceDto {
  CorrespondenceId: number;
  CorrespondenceType: number;
  CorrespondenceTypeName: string;
  RemitterId: number;
  RemitterName: string;
  DestinationDependencyId: number;
  DestinationDependencyName: string;
  ProcessTypeId: number;
  ProcessTypeName: string;
  RadicationCode: string;
  FoliosNumber: number;
  AnnexesNumber: number;
  ExpirationDate: string;
  Subject: string;
  Observations: string;
  HasExtensionDays: boolean;
  ExtensionDays: number;
  State: number;
  StateName: string;
  TypeEntryDocument: number;
  TypeEntryDocumentName: string;
  StateInDays: string;
}
