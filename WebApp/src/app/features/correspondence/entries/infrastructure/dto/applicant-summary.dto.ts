export interface ApplicantSummaryDto {
  Customer: {
    CustomerId: number;
    DocumentType: number;
    DocumentNumber: string;
    Username: string;
    Password: string;
    FailedLoginAttempts: number;
  };
  CustomerData: {
    CustomerDataId: number;
    CustomerId: number;
    PersonType: number;
    FirstName: string | null;
    LastName: string | null;
    SecondLastName: string | null;
    BusinessName: string | null;
    Address: string;
    City: string;
    Phone: string;
    Email: string;
    State: number;
  };
}
