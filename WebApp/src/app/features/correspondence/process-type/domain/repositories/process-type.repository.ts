import { ProcessType } from '../entities/process-type.entity';

export abstract class ProcessTypeRepository {
  abstract getAll(): Promise<ProcessType[]>;
}
