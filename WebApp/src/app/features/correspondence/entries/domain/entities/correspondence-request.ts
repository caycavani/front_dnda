import { Applicant } from './applicant';
import { Attachment } from './attachment';
import { PhysicalDocument } from './physical-document';

export interface RequestData {
  requesterType: string;
  representativeQuality: string;
  ProcessTypeId: string;
  dependency: string;
  receptionMedium: string;
  subject: string;
  description: string;
  webPage: string;
}

export class CorrespondenceRequest {
  constructor(
    public readonly request: RequestData,
    public readonly applicant: Applicant,
    public readonly attachments: Attachment[],
    public readonly observations: string,
    public readonly physicalDocuments: PhysicalDocument[],
  ) {}
}
