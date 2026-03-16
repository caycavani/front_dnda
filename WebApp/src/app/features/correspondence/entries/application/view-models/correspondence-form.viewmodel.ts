import { inject, Injectable, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CustomerRef } from '../../domain/references/customer-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { ProcesTypeRef } from '../../domain/references/procesType-ref';
import { UpsertCorrespondenceCommand } from '../commands/upsert-correspondence.command';
import { CorrespondenceFacade } from '../facades/correspondence.facade';

@Injectable()
export class CorrespondenceFormViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly fb = inject(FormBuilder);
  private readonly notificationService = inject(NotificationService);

  loading = signal(false);

  customers = signal<CustomerRef[]>([]);
  dependencies = signal<DependencyRef[]>([]);
  processTypes = signal<ProcesTypeRef[]>([]);

  form = this.fb.nonNullable.group({
    correspondenceType: [0, Validators.required],
    sender: [0, Validators.required],
    dependency: [0, Validators.required],
    processType: [0, Validators.required],
    folios: ['', Validators.required],
    annexes: ['', Validators.required],
    subject: ['', [Validators.required, Validators.minLength(5)]],
    observations: ['', [Validators.required, Validators.minLength(5)]],
    hasExtensionDays: ['0'],
    extensionDays: [{ value: '', disabled: true }],
    entryType: ['', Validators.required],
    file: [null as File | null],
  });

  async initialize(mode: 'create' | 'edit', correspondence?: Correspondence): Promise<void> {
    this.loading.set(true);
    try {
      const {
        requesterTypes,
        representativeQualities,
        classificationTypes,
        dependencies,
        receptionMedia,
      } = await this.facade.getCatalogs();

      this.dependencies.set(dependencies.items);
      this.processTypes.set(classificationTypes.items);
      if (mode === 'edit' && correspondence) this.patch(correspondence.id!);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.catalog.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  private async patch(id: number): Promise<void> {
    const correspondeFromDB = await this.facade.getById(id);
    this.form.patchValue({
      correspondenceType: correspondeFromDB.correspondenceType,
      sender: correspondeFromDB.remitterId,
      dependency: correspondeFromDB.destinationDependencyId,
      processType: correspondeFromDB.processTypeId,
      subject: correspondeFromDB.subject,
      observations: correspondeFromDB.observations,
      folios: correspondeFromDB.foliosNumber.toString(),
      annexes: correspondeFromDB.annexesNumber.toString(),
      entryType: correspondeFromDB.typeEntryDocument.toString(),
    });
  }

  buildCommand(): UpsertCorrespondenceCommand | null {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return null;
    }

    const value = this.form.getRawValue();

    return {
      correspondenceType: Number(value.correspondenceType),
      remitterId: Number(value.sender),
      destinationDependencyId: Number(value.dependency),
      processTypeId: Number(value.processType),

      foliosNumber: Number(value.folios),
      annexesNumber: Number(value.annexes),

      subject: value.subject,
      observations: value.observations,

      hasExtensionDays: value.hasExtensionDays === '1',
      extensionDays: value.extensionDays ? Number(value.extensionDays) : undefined,

      typeEntryDocument: Number(value.entryType),

      file: value.file ?? undefined,
    };
  }

  async submitCreate(): Promise<Correspondence | null> {
    const command = this.buildCommand();
    if (!command) return null;
    try {
      this.loading.set(true);
      const created = await this.facade.create(command);
      this.notificationService.show({
        type: 'success',
        message: 'features.correspondence.create.success',
      });
      return created;
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.create.error',
        detail: extractHttpError(error),
      });
      return null;
    } finally {
      this.loading.set(false);
    }
  }
  async submitUpdate(id: number): Promise<boolean> {
    const command = this.buildCommand();
    if (!command) return false;
    try {
      this.loading.set(true);
      await this.facade.update(id, command);
      this.notificationService.show({
        type: 'success',
        message: 'features.correspondence.update.success',
      });
      return true;
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.update.error',
        detail: extractHttpError(error),
      });
      return false;
    } finally {
      this.loading.set(false);
    }
  }

  clearNotification(): void {
    this.notificationService.clear();
  }
}
