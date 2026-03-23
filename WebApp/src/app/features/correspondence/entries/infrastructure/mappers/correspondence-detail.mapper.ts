import { Applicant, ApplicantContact } from '../../domain/entities/applicant';
import { CorrespondenceDetail } from '../../domain/entities/correspondence-detail';
import { PhysicalDocument } from '../../domain/entities/physical-document';
import { CorrespondenceDetailDto } from '../dto/correspondence-detail.dto';

export class CorrespondenceDetailMapper {
  static fromDto(dto: CorrespondenceDetailDto): CorrespondenceDetail {
    const { naturalPerson, legalPerson, anonymous, contact } = dto.applicant;

    const applicantContact: ApplicantContact | null = contact
      ? {
          address: contact.address,
          city: contact.city,
          phone: contact.phone,
          fax: contact.fax ?? null,
          email: contact.email,
        }
      : null;

    let applicant: Applicant;

    if (naturalPerson) {
      applicant = new Applicant(
        '',
        'natural',
        applicantContact,
        {
          documentType: naturalPerson.documentType,
          documentNumber: naturalPerson.documentNumber,
          firstName: naturalPerson.firstName,
          firstLastName: naturalPerson.firstLastName,
          secondLastName: naturalPerson.secondLastName ?? "",
        },
        null,
        null,
      );
    } else if (legalPerson) {
      applicant = new Applicant(
        '',
        'legal',
        applicantContact,
        null,
        {
          nit: legalPerson.nit,
          companyName: legalPerson.companyName,
        },
        null,
      );
    } else {
      applicant = new Applicant(
        '',
        'anonymous',
        { address: '', city: '', phone: '', fax: null, email: '' },
        null,
        null,
        { email: anonymous?.email ?? null },
      );
    }

    return new CorrespondenceDetail(
      String(dto.id),
      {
        requesterType: dto.request.requesterType,
        representativeQuality: dto.request.representativeQuality,
        ProcessTypeId: dto.request.classificationType,
        dependency: dto.request.dependency,
        receptionMedium: dto.request.receptionMedium,
        subject: dto.request.subject,
        description: dto.request.description,
        webPage: dto.request.webPage ?? '',
      },
      applicant,
      dto.physicalDocuments.map((d) => new PhysicalDocument(d.type, d.quantity, d.description)),
      dto.observations,
    );
  }
}
