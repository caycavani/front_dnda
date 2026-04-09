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
        'Applicant.NaturalPerson.FirstName',
        `${applicant.naturalPerson.firstName}`.trim(),
      );
      formData.append(
        'Applicant.NaturalPerson.LastName',
        `${applicant.naturalPerson.firstLastName}`.trim(),
      );
      formData.append(
        'Applicant.NaturalPerson.SecondLastName',
        `${applicant.naturalPerson.secondLastName ?? ''}`.trim(),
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
      formData.append('Applicant.Anonymous.Email', applicant.anonymous.email?.trim() ?? '');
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
      const { file } = attachment;
      if (!file) return;

      formData.append(`FileDataDto[${index}].File`, file, file.name);
      formData.append(`FileDataDto[${index}].DocumentName`, file.name);
      formData.append(`FileDataDto[${index}].ContentType`, file.type);
      formData.append(`Attachments[${index}].Folios`, String(attachment.folios ?? 0));
      formData.append(`Attachments[${index}].DocumentType`, attachment.contentType ?? '');
      formData.append(`Attachments[${index}].ContentType`, attachment.contentType ?? '');
      formData.append(`Attachments[${index}].DocumentName`, attachment.documentName ?? '');
    });

    request.physicalDocuments.forEach((doc, index) => {
      formData.append(`PhysicalDocuments[${index}].DocumentType`, doc.type);
      formData.append(`PhysicalDocuments[${index}].Quantity`, String(doc.quantity));
      formData.append(`PhysicalDocuments[${index}].Description`, doc.description.trim());
    });

    return formData;
  }
}
