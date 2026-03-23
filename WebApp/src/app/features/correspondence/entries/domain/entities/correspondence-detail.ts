import { Applicant } from "./applicant";
import { RequestData } from "./correspondence-request";
import { PhysicalDocument } from "./physical-document";

export class CorrespondenceDetail {
  constructor(
    public readonly id: string,
    public readonly request: RequestData,
    public readonly applicant: Applicant,
    public readonly physicalDocuments: PhysicalDocument[],
    public readonly observations: string,
    public readonly webPage?: string
  ) {}
}
