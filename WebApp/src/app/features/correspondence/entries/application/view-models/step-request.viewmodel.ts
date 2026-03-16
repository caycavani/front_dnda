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

@Injectable()
export class StepRequestViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly fb = inject(FormBuilder);

  loading = signal(false);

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

  requesterTypeSelected = computed(
    () => this.form.controls.requesterType.value as RequesterKind | '',
  );

  async initialize(): Promise<void> {
    this.loading.set(true);
    try {
      const catalogs = await this.facade.getCatalogs();
      this.requesterTypes.set(catalogs.requesterTypes.items);
      this.representativeQualities.set(catalogs.representativeQualities.items);
      this.classificationTypes.set(catalogs.classificationTypes.items);
      this.dependencies.set(catalogs.dependencies.items);
      this.receptionMedia.set(catalogs.receptionMedia.items);
    } finally {
      this.loading.set(false);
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
      classificationType: v.classificationType,
      dependency: v.dependency,
      receptionMedium: v.receptionMedium,
      subject: v.subject,
      description: v.description,
    };
  }
}
