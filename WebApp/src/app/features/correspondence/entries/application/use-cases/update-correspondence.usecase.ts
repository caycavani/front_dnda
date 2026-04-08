import { inject, Injectable } from '@angular/core';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { UpsertCorrespondenceCommand } from '../commands/upsert-correspondence.command';
import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';

@Injectable()
export class UpdateCorrespondenceUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(id: number, command: UpsertCorrespondenceCommand): Promise<void> {
    if (!id) throw new Error('CORRESPONDENCE_ID_REQUIRED');
    const formData = this.toFormData(id, command);
    await this.repository.update(formData);
  }

  async executeTwo(id: number, request: CorrespondenceRequest): Promise<void> {
    await this.repository.updateTwo(id, request);
  }

  private toFormData(id: number, command: UpsertCorrespondenceCommand): FormData {
    const formData = new FormData();

    formData.append('CorrespondenceId', String(id));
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
