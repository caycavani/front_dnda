import { inject, Injectable } from '@angular/core';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { UpsertCorrespondenceCommand } from '../commands/upsert-correspondence.command';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';

@Injectable()
export class CreateCorrespondenceUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(command: UpsertCorrespondenceCommand): Promise<Correspondence> {
    if (!command.subject) throw new Error('SUBJECT_REQUIRED');
    const formData = this.toFormData(command);
    return await this.repository.create(formData);
  }

  async executeTwo(request: CorrespondenceRequest): Promise<Correspondence> {
    return await this.repository.createTwo(request);
  }

  private toFormData(command: UpsertCorrespondenceCommand): FormData {
    const formData = new FormData();

    formData.append('CorrespondenceType', String(command.correspondenceType));
    formData.append('RemitterId', String(command.remitterId));
    formData.append('DestinationDependencyId', String(command.destinationDependencyId));
    formData.append('ProcessTypeId', String(command.processTypeId));

    formData.append('FoliosNumber', String(command.foliosNumber));
    formData.append('AnnexesNumber', String(command.annexesNumber));

    formData.append('Subject', command.subject);
    formData.append('Observations', command.observations);

    formData.append('HasExtensionDays', String(command.hasExtensionDays));

    if (command.extensionDays) formData.append('ExtensionDays', String(command.extensionDays));

    formData.append('TypeEntryDocument', String(command.typeEntryDocument));

    if (command.file) formData.append('FileDataDto.File', command.file);

    return formData;
  }
}
