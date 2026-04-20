import { Applicant, ApplicantContact } from '../../domain/entities/applicant';
import { Attachment } from '../../domain/entities/attachment';
import { CorrespondenceDetail } from '../../domain/entities/correspondence-detail';
import { PhysicalDocument } from '../../domain/entities/physical-document';
import { CorrespondenceDetailApiDto, CorrespondenceDetailDto } from '../dto/correspondence-detail.dto';

export class CorrespondenceDetailMapper {
  /**
   * Mapea la respuesta real de GET /api/v1/Correspondence/{id}.
   * FileData no trae DocumentType objeto ni Size/Url.
   * PhysicalDocuments trae DocumentType como string plano.
   */
  static fromApiDto(dto: CorrespondenceDetailApiDto): CorrespondenceDetail {
    return CorrespondenceDetailMapper.buildDetail(
      dto,
      dto.FileData.map(
        (f) => new Attachment(undefined, undefined, undefined, f.ContentType, f.DocumentName, undefined, undefined),
      ),
      dto.PhysicalDocuments.map(
        (d) => new PhysicalDocument(d.DocumentType, d.Quantity, d.Description),
      ),
    );
  }

  /** Mapea el mock local (FileData con DocumentType objeto, Size y Url presentes). */
  static fromDto(dto: CorrespondenceDetailDto): CorrespondenceDetail {
    return CorrespondenceDetailMapper.buildDetail(
      dto,
      dto.FileData.map(
        (f) =>
          new Attachment(undefined, undefined, f.DocumentType.Name, f.ContentType, f.DocumentName, f.Size, f.Url),
      ),
      dto.PhysicalDocuments.map(
        (d) => new PhysicalDocument(d.DocumentType.Name, d.Quantity, d.Description),
      ),
    );
  }

  private static buildDetail(
    dto: Pick<CorrespondenceDetailDto, 'Id' | 'Request' | 'Applicant' | 'Observations'>,
    attachments: Attachment[],
    physicalDocuments: PhysicalDocument[],
  ): CorrespondenceDetail {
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
      attachments,
      physicalDocuments,
      dto.Observations,
      dto.Request.WebPage ?? '',
    );
  }
}
