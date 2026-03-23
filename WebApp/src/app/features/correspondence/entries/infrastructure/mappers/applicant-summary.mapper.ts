import { ApplicantSummary } from '../../domain/entities/applicantSummary';
import { ApplicantSummaryDto } from '../dto/applicant-summary.dto';

export class ApplicantSummaryMapper {
  static fromDto(dto: ApplicantSummaryDto): ApplicantSummary {
    const base = {
      id: dto.ApplicantId,
      address: dto.Address,
      city: dto.City,
      phone: dto.Phone,
      fax: dto.Fax,
      email: dto.Email,
    };

    if (dto.Kind === 'natural') {
      return {
        ...base,
        kind: 'natural',
        documentType: dto.DocumentType,
        documentNumber: dto.DocumentNumber,
        firstName: dto.FirstName,
        firstLastName: dto.FirstLastName,
        secondLastName: dto.SecondLastName,
      };
    }

    return {
      ...base,
      kind: 'legal',
      nit: dto.Nit,
      companyName: dto.CompanyName,
    };
  }

  static fromDtoList(dtos: ApplicantSummaryDto[]): ApplicantSummary[] {
    return dtos.map((dto) => ApplicantSummaryMapper.fromDto(dto));
  }
}
