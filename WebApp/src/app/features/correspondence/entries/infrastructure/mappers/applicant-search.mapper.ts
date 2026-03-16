import { Applicant, ApplicantContact } from '../../domain/entities/applicant';
import { ApplicantSearchDto } from '../dto/applicant-search.dto';

export class ApplicantSearchMapper {
  static toDomain(dto: ApplicantSearchDto): Applicant {
    const contact: ApplicantContact | null = dto.Contact
      ? {
          address: dto.Contact.Address,
          city: dto.Contact.City,
          phone: dto.Contact.Phone,
          fax: dto.Contact.Fax,
          email: dto.Contact.Email,
          web: dto.Contact.Web ?? '',
        }
      : null;

    return new Applicant(
      dto.ApplicantId,
      dto.Kind,
      contact,
      dto.NaturalPerson
        ? {
            documentType: dto.NaturalPerson.DocumentType,
            documentNumber: dto.NaturalPerson.DocumentNumber,
            firstName: dto.NaturalPerson.FirstName,
            firstLastName: dto.NaturalPerson.FirstLastName,
            secondLastName: dto.NaturalPerson.SecondLastName,
          }
        : null,
      dto.LegalPerson
        ? {
            nit: dto.LegalPerson.Nit,
            companyName: dto.LegalPerson.CompanyName,
          }
        : null,
      dto.Anonymous ? { email: dto.Anonymous.Email } : null,
    );
  }
}
