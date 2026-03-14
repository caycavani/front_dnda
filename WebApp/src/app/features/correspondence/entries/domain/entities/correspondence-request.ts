import { Applicant } from './applicant';
import { Attachment } from './attachment';

export interface RequestData {
  requesterType: string;
  representativeQuality: string;
  classificationType: string;
  dependency: string;
  receptionMedium: string;
  subject: string;
  description: string;
  webPage: string | null;
}

export class CorrespondenceRequest {
  constructor(
    public readonly request: RequestData,
    public readonly applicant: Applicant,
    public readonly attachments: Attachment[],
    public readonly observations: string,
  ) {}
}
