export interface UpsertCorrespondenceCommand {
  correspondenceType: number;
  remitterId: number;
  destinationDependencyId: number;
  processTypeId: number;

  foliosNumber: number;
  annexesNumber: number;

  subject: string;
  observations: string;

  hasExtensionDays: boolean;
  extensionDays?: number;

  typeEntryDocument: number;

  file?: File;
}
