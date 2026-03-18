import { computed, inject, Injectable, signal } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { FormBuilder, Validators } from '@angular/forms';
import { RequesterTypeRef } from '../../domain/references/requester-type.ref';
import { RepresentativeQualityRef } from '../../domain/references/representative-quality.ref';
import { ProcesTypeRef } from '../../domain/references/procesType-ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { ReceptionMediumRef } from '../../domain/references/reception-medium.ref';
import { RequesterKind } from '../../domain/entities/applicant';
import { RequestData } from '../../domain/entities/correspondence-request';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable()
export class StepRequestViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly fb = inject(FormBuilder);
  private readonly notificationService = inject(NotificationService);
  

  loading = signal(false);
  loadingQualities = signal(false);

  requesterTypes = signal<RequesterTypeRef[]>([]);
  representativeQualities = signal<RepresentativeQualityRef[]>([]);
  classificationTypes = signal<ProcesTypeRef[]>([]);
  dependencies = signal<DependencyRef[]>([]);
  receptionMedia = signal<ReceptionMediumRef[]>([]);

  form = this.fb.nonNullable.group({
    requesterType: ['', Validators.required],
    representativeQuality: ['', Validators.required],
    classificationType: ['', Validators.required],
    dependency: ['', Validators.required],
    receptionMedium: ['', Validators.required],
    subject: ['', Validators.required],
    description: ['', Validators.required],
  });

  formStatus = toSignal(this.form.statusChanges, { initialValue: this.form.status });

  requesterTypeSelected = computed(
    () => this.form.controls.requesterType.value as RequesterKind | '',
  );

  async initialize(): Promise<void> {
    this.loading.set(true);
    try {
      const catalogs = await this.facade.getCatalogs();
      this.requesterTypes.set(catalogs.requesterTypes.items);
      this.classificationTypes.set(catalogs.classificationTypes.items);
      this.dependencies.set(catalogs.dependencies.items);
      this.receptionMedia.set(catalogs.receptionMedia.items);

      const hasErrors = [
        catalogs.requesterTypes,
        catalogs.classificationTypes,
        catalogs.receptionMedia,
      ].some((c) => c.items.length === 0);

      if (hasErrors) {
        this.notificationService.show({
          type: 'warning',
          message: 'features.correspondence.catalog.partial',
        });
      }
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

  async loadRepresentativeQualities(
    requesterId: number,
    isAnonymous: boolean = false,
  ): Promise<void> {
    this.representativeQualities.set([]);
    this.form.controls.representativeQuality.setValue('');
    this.loadingQualities.set(true);
    try {
      const result = await this.facade.getRepresentativeQualities(requesterId);
      this.representativeQualities.set(result.items);

      if (isAnonymous && result.items.length === 1) {
        this.form.controls.representativeQuality.setValue(String(result.items[0].id));
        this.form.controls.representativeQuality.disable();
      } else {
        this.form.controls.representativeQuality.enable();
      }
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.catalog.qualitiesError',
        detail: extractHttpError(error),
      });
    } finally {
      this.loadingQualities.set(false);
    }
  }

  isValid(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return false;
    }
    return true;
  }

  getRequestData(): RequestData {
    const v = this.form.getRawValue();
    return {
      requesterType: v.requesterType,
      representativeQuality: v.representativeQuality,
      ProcessTypeId: v.classificationType,
      dependency: v.dependency,
      receptionMedium: v.receptionMedium,
      subject: v.subject,
      description: v.description,
    };
  }
}
