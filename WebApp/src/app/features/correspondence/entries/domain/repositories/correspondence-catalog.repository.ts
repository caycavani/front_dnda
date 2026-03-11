import { Page } from 'app/shared/domain/page';
import { CustomerRef } from '../references/customer-ref';
import { DependencyRef } from '../references/dependency-ref';
import { ProcesTypeRef } from '../references/procesType-ref';

export abstract class CorrespondenceCatalogRepository {
  abstract getCustomers(): Promise<Page<CustomerRef>>;

  abstract getDependencies(): Promise<Page<DependencyRef>>;

  abstract getProcessTypes(): Promise<Page<ProcesTypeRef>>;
}
