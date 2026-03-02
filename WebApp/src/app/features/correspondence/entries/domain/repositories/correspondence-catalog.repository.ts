import { CustomerRef } from '../references/customer-ref';
import { DependencyRef } from '../references/dependency-ref';
import { ProcesTypeRef } from '../references/procesType-ref';

export abstract class CorrespondenceCatalogRepository {
  abstract getCountries(): Promise<CustomerRef[]>;

  abstract getDependencies(): Promise<DependencyRef[]>;

  abstract getProcesTypes(): Promise<ProcesTypeRef[]>;
}
