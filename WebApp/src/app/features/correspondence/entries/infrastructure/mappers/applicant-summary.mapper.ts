import { ApplicantSummary } from '../../domain/entities/applicantSummary';
import { ApplicantSummaryDto } from '../dto/applicant-summary.dto';

export class ApplicantSummaryMapper {
  static fromDto(dto: ApplicantSummaryDto): ApplicantSummary {
    const { Customer, CustomerData } = dto;

    const base = {
      id: String(Customer.CustomerId),
      address: CustomerData.Address,
      city: CustomerData.City,
      phone: CustomerData.Phone,
      fax: null, // La API no retorna Fax, se mantiene null
      email: CustomerData.Email,
    };

    const isLegal = CustomerData.BusinessName !== null;

    if (isLegal) {
      return {
        ...base,
        kind: 'legal',
        nit: Customer.DocumentNumber,
        companyName: CustomerData.BusinessName!,
      };
    }

    return {
      ...base,
      kind: 'natural',
      documentType: String(Customer.DocumentType),
      documentNumber: Customer.DocumentNumber,
      firstName: CustomerData.FirstName ?? '',
      firstLastName: CustomerData.LastName ?? '',
      secondLastName: CustomerData.SecondLastName,
    };
  }

  static fromDtoList(dtos: ApplicantSummaryDto[]): ApplicantSummary[] {
    return dtos.map((dto) => ApplicantSummaryMapper.fromDto(dto));
  }
}
