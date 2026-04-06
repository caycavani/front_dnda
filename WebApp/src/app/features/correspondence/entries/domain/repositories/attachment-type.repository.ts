import { AttachmentType } from '../entities/attachment-type';

export abstract class AttachmentTypeRepository {
  abstract getByProcessType(processTypeId: number): Promise<AttachmentType[]>;
}
