export interface CorrespondenceDetailDto {
  id: number;
  request: {
    requesterType: string;
    representativeQuality: string;
    classificationType: string;
    dependency: string;
    receptionMedium: string;
    subject: string;
    description: string;
    webPage?: string;
  };
  applicant: {
    naturalPerson: {
      documentType: string;
      documentNumber: string;
      firstName: string;
      firstLastName: string;
      secondLastName?: string;
    } | null;
    legalPerson: {
      nit: string;
      companyName: string;
    } | null;
    anonymous: {
      email?: string;
    } | null;
    contact: {
      address: string;
      city: string;
      phone: string;
      fax?: string;
      email: string;
    } | null;
  };
  attachments: { fileIndex: number; folios: number }[];
  physicalDocuments: { type: string; quantity: number; description: string }[];
  observations: string;
}
