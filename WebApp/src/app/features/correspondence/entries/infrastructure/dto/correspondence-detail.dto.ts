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
