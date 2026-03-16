export interface ApplicantSummaryDto {
  ApplicantId: string;
  DocumentType: string;
  DocumentNumber: string;
  FirstName: string;
  FirstLastName: string;
  SecondLastName: string | null;
}
