import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';

export class CorrespondenceEntryMapper {
  static toFormData(request: CorrespondenceRequest): FormData {
    const formData = new FormData();

    const applicant = request.applicant;

    const json = {
      request: request.request,
      applicant: {
        naturalPerson: applicant.naturalPerson,
        legalPerson: applicant.legalPerson,
        anonymous: applicant.anonymous,
        contact: applicant.contact,
      },
      attachments: request.attachments.map((attachment, index) => ({
        fileIndex: index,
        folios: attachment.folios,
      })),
      observations: request.observations,
    };

    formData.append('data', JSON.stringify(json));

    request.attachments.forEach((attachment) => {
      formData.append('files', attachment.file, attachment.name);
    });

    return formData;
  }
}
