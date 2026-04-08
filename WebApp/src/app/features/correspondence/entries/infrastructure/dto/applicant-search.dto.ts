export interface ApplicantContactDto {
  Address: string;
  City: string;
  Phone: string;
  Fax: string | null;
  Email: string;
  Web: string | null;
}

export interface NaturalPersonDto {
  DocumentType: string;
  DocumentNumber: string;
  FirstName: string;
  FirstLastName: string;
  SecondLastName: string | null;
}

export interface LegalPersonDto {
  Nit: string;
  CompanyName: string;
}

export interface AnonymousDto {
  Email: string | null;
}

export interface ApplicantSearchDto {
  ApplicantId: string;
  Kind: 'natural' | 'legal' | 'anonymous';
  NaturalPerson: NaturalPersonDto | null;
  LegalPerson: LegalPersonDto | null;
  Anonymous: AnonymousDto | null;
  Contact: ApplicantContactDto | null;
}
