import { CustomerRef } from '../references/customer-ref';
import { DependencyRef } from '../references/dependency-ref';
import { ProcesTypeRef } from '../references/procesType-ref';

export abstract class CorrespondenceCatalogRepository {
  abstract getCustomers(): Promise<CustomerRef[]>;

  abstract getDependencies(): Promise<DependencyRef[]>;

  abstract getProcessTypes(): Promise<ProcesTypeRef[]>;
}
