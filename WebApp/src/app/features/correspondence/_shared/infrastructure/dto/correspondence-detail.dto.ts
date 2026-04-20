/** Shape que devuelve GET /api/v1/Correspondence/{id} en producción. */
export interface CorrespondenceDetailApiDto {
  Id: number;
  Request: {
    RequesterType: string;
    RepresentativeQuality: string;
    ProcessTypeId: string;
    CorrespondenceType: string;
    Dependency: string;
    ReceptionMedium: string;
    RadicationCode: string;
    Subject: string;
    Description: string;
    WebPage?: string;
  };
  Applicant: {
    NaturalPerson: {
      DocumentType: string;
      DocumentNumber: string;
      FirstName: string;
      LastName: string;
      SecondLastName?: string;
    } | null;
    LegalPerson: {
      Nit: string;
      CompanyName: string;
    } | null;
    Anonymous: {
      Email?: string;
    } | null;
    Contact: {
      Address: string;
      City: string;
      Phone: string;
      Fax?: string;
      Email: string;
    } | null;
  };
  FileData: {
    File: unknown | null;
    Document: unknown | null;
    ContentType: string;
    DocumentName: string;
  }[];
  PhysicalDocuments: {
    DocumentType: string;
    Quantity: number;
    Description: string;
  }[];
  Observations: string;
}

/** Shape del mock local (usado como referencia / fallback). */
export interface CorrespondenceDetailDto {
  Id: number;
  Request: {
    RequesterType: string;
    RepresentativeQuality: string;
    ProcessTypeId: string;
    CorrespondenceType: string;
    Dependency: string;
    ReceptionMedium: string;
    RadicationCode: string;
    Subject: string;
    Description: string;
    WebPage?: string;
  };
  Applicant: {
    NaturalPerson: {
      DocumentType: string;
      DocumentNumber: string;
      FirstName: string;
      LastName: string;
      SecondLastName?: string;
    } | null;
    LegalPerson: {
      Nit: string;
      CompanyName: string;
    } | null;
    Anonymous: {
      Email?: string;
    } | null;
    Contact: {
      Address: string;
      City: string;
      Phone: string;
      Fax?: string;
      Email: string;
    } | null;
  };
  FileData: {
    DocumentType: { Id: number; Name: string };
    ContentType: string;
    DocumentName: string;
    Size: string;
    Url: string;
  }[];
  PhysicalDocuments: {
    DocumentType: { Id: number; Name: string };
    Quantity: number;
    Description: string;
  }[];
  Observations: string;
}
