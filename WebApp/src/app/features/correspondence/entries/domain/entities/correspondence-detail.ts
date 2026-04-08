import { Applicant } from './applicant';
import { Attachment } from './attachment';
import { RequestData } from './correspondence-request';
import { PhysicalDocument } from './physical-document';

export class CorrespondenceDetail {
  constructor(
    public readonly id: string,
    public readonly request: RequestData,
    public readonly applicant: Applicant,
    public readonly attachments: Attachment[],
    public readonly physicalDocuments: PhysicalDocument[],
    public readonly observations: string,
    public readonly webPage?: string,
  ) {}
}
