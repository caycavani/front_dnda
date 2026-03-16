import { ApplicantSummary } from '../../domain/entities/applicantSummary';
import { ApplicantSummaryDto } from '../dto/applicant-summary.dto';

export class ApplicantSummaryMapper {
  static toDomain(dto: ApplicantSummaryDto): ApplicantSummary {
    return new ApplicantSummary(
      dto.ApplicantId,
      dto.DocumentType,
      dto.DocumentNumber,
      dto.FirstName,
      dto.FirstLastName,
      dto.SecondLastName,
    );
  }
}
