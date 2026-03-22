import { Page } from 'app/shared/domain/page';
import { CustomerRef } from '../references/customer-ref';
import { DependencyRef } from '../references/dependency-ref';
import { ProcesTypeRef } from '../references/procesType-ref';
import { RequesterTypeRef } from '../references/requester-type.ref';
import { RepresentativeQualityRef } from '../references/representative-quality.ref';
import { ReceptionMediumRef } from '../references/reception-medium.ref';
import { DocumentTypeRef } from '../references/document-types';
import { CountryRef } from '../references/country-ref';

export abstract class CorrespondenceCatalogRepository {
  abstract getCustomers(): Promise<Page<CustomerRef>>;

  abstract getDependencies(): Promise<Page<DependencyRef>>;

  abstract getDocumentTypes(): Promise<Page<DocumentTypeRef>>;

  abstract getProcessTypes(): Promise<Page<ProcesTypeRef>>;

  abstract getRequesterTypes(): Promise<Page<RequesterTypeRef>>;

  abstract getRepresentativeQualities(): Promise<Page<RepresentativeQualityRef>>;

  abstract getReceptionMedia(): Promise<Page<ReceptionMediumRef>>;

  abstract getCountries(): Promise<Page<CountryRef>>;
}
