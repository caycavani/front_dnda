// infrastructure/dto/applicant-summary.dto.ts

interface ApplicantSummaryBaseDto {
  ApplicantId: string;
  Address: string;
  City: string;
  Phone: string;
  Fax: string | null;
  Email: string;
}

export interface NaturalApplicantSummaryDto extends ApplicantSummaryBaseDto {
  Kind: 'natural';
  DocumentType: string;
  DocumentNumber: string;
  FirstName: string;
  FirstLastName: string;
  SecondLastName: string | null;
}

export interface LegalApplicantSummaryDto extends ApplicantSummaryBaseDto {
  Kind: 'legal';
  Nit: string;
  CompanyName: string;
}

export type ApplicantSummaryDto = NaturalApplicantSummaryDto | LegalApplicantSummaryDto;
