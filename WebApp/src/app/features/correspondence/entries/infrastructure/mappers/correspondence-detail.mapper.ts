import { Applicant, ApplicantContact } from '../../domain/entities/applicant';
import { Attachment } from '../../domain/entities/attachment';
import { CorrespondenceDetail } from '../../domain/entities/correspondence-detail';
import { FileData } from '../../domain/entities/fileData';
import { PhysicalDocument } from '../../domain/entities/physical-document';
import { CorrespondenceDetailDto } from '../dto/correspondence-detail.dto';

export class CorrespondenceDetailMapper {
  static fromDto(dto: CorrespondenceDetailDto): CorrespondenceDetail {
    const { NaturalPerson, LegalPerson, Anonymous, Contact } = dto.Applicant;

    const applicantContact: ApplicantContact | null = Contact
      ? {
          address: Contact.Address,
          city: Contact.City,
          phone: Contact.Phone,
          fax: Contact.Fax ?? null,
          email: Contact.Email,
        }
      : null;

    let applicant: Applicant;

    if (NaturalPerson) {
      applicant = Applicant.createNatural(
        {
          documentType: NaturalPerson.DocumentType,
          documentNumber: NaturalPerson.DocumentNumber,
          firstName: NaturalPerson.FirstName,
          firstLastName: NaturalPerson.LastName,
          secondLastName: NaturalPerson.SecondLastName ?? null,
        },
        applicantContact!,
      );
    } else if (LegalPerson) {
      applicant = Applicant.createLegal(
        {
          nit: LegalPerson.Nit,
          companyName: LegalPerson.CompanyName,
        },
        applicantContact!,
      );
    } else {
      applicant = Applicant.createAnonymous({
        email: Anonymous?.Email ?? null,
      });
    }

    return new CorrespondenceDetail(
      String(dto.Id),
      {
        requesterType: dto.Request.RequesterType,
        representativeQuality: dto.Request.RepresentativeQuality,
        ProcessTypeId: dto.Request.ProcessTypeId,
        dependency: dto.Request.Dependency,
        receptionMedium: dto.Request.ReceptionMedium,
        subject: dto.Request.Subject,
        description: dto.Request.Description,
        webPage: dto.Request.WebPage ?? '',
      },
      applicant,
      dto.FileData.map(
        (f) =>
          new Attachment(
            undefined,
            undefined,
            f.DocumentType.Name,
            f.ContentType,
            f.DocumentName,
            f.Size,
            f.Url,
          ),
      ),
      dto.PhysicalDocuments.map(
        (d) => new PhysicalDocument(d.DocumentType.Name, d.Quantity, d.Description),
      ),
      dto.Observations,
      dto.Request.WebPage ?? '',
    );
  }
}
