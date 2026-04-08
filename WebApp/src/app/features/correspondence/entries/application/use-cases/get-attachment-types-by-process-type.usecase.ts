import { inject, Injectable } from '@angular/core';
import { AttachmentTypeRepository } from '../../domain/repositories/attachment-type.repository';
import { AttachmentType } from '../../domain/entities/attachment-type';

@Injectable()
export class GetAttachmentTypesByProcessTypeUseCase {
  private readonly repository = inject(AttachmentTypeRepository);

  async execute(processTypeId: number): Promise<AttachmentType[]> {
    return this.repository.getByProcessType(processTypeId);
  }
}
