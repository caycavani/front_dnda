import { computed, inject, Injectable, signal } from '@angular/core';
import { CorrespondenceFacade } from '../facades/correspondence.facade';
import { FormBuilder, Validators } from '@angular/forms';
import { RequesterTypeRef } from '../../domain/references/requester-type.ref';
import { RepresentativeQualityRef } from '../../domain/references/representative-quality.ref';
import { DependencyRef } from '../../domain/references/dependency-ref';
import { ReceptionMediumRef } from '../../domain/references/reception-medium.ref';
import { RequesterKind } from '../../domain/entities/applicant';
import { RequestData } from '../../domain/entities/correspondence-request';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { toSignal } from '@angular/core/rxjs-interop';
import { CorrespondenceDetail } from '../../domain/entities/correspondence-detail';
import { ProcessTypeRef } from '../../domain/references/procesType-ref';
import { EmailPrefillData } from 'app/features/correspondence/_shared/presentation/components/correspondence-modal/correspondence-modal.component';

@Injectable()
export class StepRequestViewModel {
  private readonly facade = inject(CorrespondenceFacade);
  private readonly fb = inject(FormBuilder);
  private readonly notificationService = inject(NotificationService);
  private catalogsLoaded = false;

  loading = signal(false);
  loadingQualities = signal(false);

  requesterTypes = signal<RequesterTypeRef[]>([]);
  representativeQualities = signal<RepresentativeQualityRef[]>([]);
  processTypes = signal<ProcessTypeRef[]>([]);
  loadingProcessTypes = signal(false);
  dependencies = signal<DependencyRef[]>([]);
  receptionMedia = signal<ReceptionMediumRef[]>([]);

  form = this.fb.nonNullable.group({
    requesterType: ['', Validators.required],
    representativeQuality: ['', Validators.required],
    classificationType: ['', Validators.required],
    dependency: ['', Validators.required],
    receptionMedium: ['', Validators.required],
    subject: [
      '',
      [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(200),
        Validators.pattern(/^(?!\s*$).+/),
      ],
    ],
    description: [
      '',
      [
        Validators.required,
        Validators.minLength(20),
        Validators.maxLength(20000),
        Validators.pattern(/^(?!\s*$).+/),
      ],
    ],
    webPage: ['', Validators.pattern(/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/)],
  });

  formStatus = toSignal(this.form.statusChanges, { initialValue: this.form.status });

  requesterTypeSelected = computed(
    () => this.form.controls.requesterType.value as RequesterKind | '',
  );

  classificationTypeId = computed(() => {
    const val = this.form.controls.classificationType.value;
    return val ? Number(val) : null;
  });

  async initialize(): Promise<void> {
    if (this.catalogsLoaded) return;
    this.catalogsLoaded = true;
    this.loading.set(true);
    try {
      const catalogs = await this.facade.getCatalogs();
      this.requesterTypes.set(catalogs.requesterTypes.items);
      this.representativeQualities.set(catalogs.representativeQualities.items);
      this.dependencies.set(catalogs.dependencies.items);
      this.receptionMedia.set(catalogs.receptionMedia.items);

      const hasErrors = [catalogs.requesterTypes, catalogs.receptionMedia].some(
        (c) => c.items.length === 0,
      );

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

  async loadProcessTypes(idDependency: number): Promise<void> {
    this.loadingProcessTypes.set(true);
    this.processTypes.set([]);
    this.form.controls.classificationType.setValue('');
    try {
      const result = await this.facade.getCorrespondenceProcessType(idDependency);
      this.processTypes.set(result);
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.correspondence.catalog.processTypes.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loadingProcessTypes.set(false);
    }
  }

  patchFromDetail(detail: CorrespondenceDetail): void {
    this.form.patchValue({
      requesterType: detail.request.requesterType,
      representativeQuality: detail.request.representativeQuality,
      dependency: detail.request.dependency,
      classificationType: detail.request.requesterType,
      receptionMedium: detail.request.receptionMedium,
      subject: detail.request.subject,
      description: detail.request.description,
      webPage: detail.request.webPage ?? '',
    });

    this.form.markAllAsTouched();
  }

  isValid(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return false;
    }
    return true;
  }

  getInvalidFieldNames(): string {
    const labels: Record<string, string> = {
      requesterType:         'Tipo de solicitante',
      representativeQuality: 'Calidad del solicitante',
      classificationType:    'Tipo de clasificación',
      dependency:            'Dependencia',
      receptionMedium:       'Medio de correspondencia',
      subject:               'Asunto',
      description:           'Descripción',
      webPage:               'Página web',
    };
    return Object.entries(this.form.controls)
      .filter(([, ctrl]) => ctrl.invalid)
      .map(([key]) => labels[key] ?? key)
      .join(', ');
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
      webPage: v.webPage,
    };
  }

  prefillFromEmail(data: EmailPrefillData): void {
    const firstRequesterType = this.requesterTypes()[0];
    const firstQuality       = this.representativeQualities()[0];
    const n = (s: string) => s.toLowerCase();
    const emailMedium = this.receptionMedia().find(
      (m) => n(m.name).includes('correo') && n(m.name).includes('institucional'),
    );

    this.form.patchValue({
      requesterType:         firstRequesterType ? String(firstRequesterType.id) : '',
      representativeQuality: firstQuality       ? String(firstQuality.id)       : '',
      receptionMedium:       emailMedium        ? String(emailMedium.id)        : '',
      subject:               data.subject,
      description:           data.body,
    });
    this.form.controls.description.disable();
  }

  private stripHtml(html: string): string {
    return html
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1000);
  }
}
