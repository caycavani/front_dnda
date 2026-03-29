import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';

export class CorrespondenceEntryMapper {
  static toFormData(request: CorrespondenceRequest): FormData {
    const formData = new FormData();

    const applicant = request.applicant;

    formData.append('Request.RequesterType', String(Number(request.request.requesterType)));
    formData.append(
      'Request.RepresentativeQuality',
      String(Number(request.request.representativeQuality)),
    );
    formData.append('Request.ProcessTypeId', String(Number(request.request.ProcessTypeId)));
    formData.append('Request.CorrespondenceType', '0');
    formData.append('Request.Dependency', String(Number(request.request.dependency)));
    formData.append('Request.ReceptionMedium', request.request.receptionMedium);
    formData.append('Request.Subject', request.request.subject.trim());
    formData.append('Request.Description', request.request.description.trim());
    formData.append('Request.WebPage', request.request.webPage?.trim() ?? '');

    if (applicant.naturalPerson) {
      formData.append(
        'Applicant.NaturalPerson.DocumentType',
        String(Number(applicant.naturalPerson.documentType)),
      );
      formData.append(
        'Applicant.NaturalPerson.DocumentNumber',
        applicant.naturalPerson.documentNumber,
      );
      formData.append(
        'Applicant.NaturalPerson.FullName',
        `${applicant.naturalPerson.firstName} ${applicant.naturalPerson.firstLastName} ${applicant.naturalPerson.secondLastName ?? ''}`.trim(),
      );
    }

    if (applicant.legalPerson) {
      formData.append('Applicant.LegalPerson.Nit', applicant.legalPerson.nit.trim());
      formData.append(
        'Applicant.LegalPerson.CompanyName',
        applicant.legalPerson.companyName.trim(),
      );
    }

    if (applicant.anonymous) {
      formData.append('Applicant.Anonymous.Email', applicant.anonymous.email ?? '');
    }

    if (applicant.contact) {
      formData.append('Applicant.Contact.Address', applicant.contact.address.trim());
      formData.append('Applicant.Contact.City', applicant.contact.city.trim());
      formData.append('Applicant.Contact.Phone', applicant.contact.phone.trim());
      formData.append('Applicant.Contact.Fax', applicant.contact.fax ?? '');
      formData.append('Applicant.Contact.Email', applicant.contact.email.trim());
    }

    formData.append('Observations', request.observations.trim()); 

    request.attachments.forEach((attachment, index) => {
      formData.append(`FileDataDto[${index}].File`, attachment.file, attachment.name);
      formData.append(`FileDataDto[${index}].DocumentName`, attachment.name);
      formData.append(`FileDataDto[${index}].ContentType`, attachment.file.type);
    });

    request.physicalDocuments.forEach((doc, index) => {
      formData.append(`PhysicalDocuments[${index}].Type`, doc.type);
      formData.append(`PhysicalDocuments[${index}].Quantity`, String(doc.quantity));
      formData.append(`PhysicalDocuments[${index}].Description`, doc.description.trim());
    });

    return formData;
  }
}
