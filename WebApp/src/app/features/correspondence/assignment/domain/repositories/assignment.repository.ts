import { Page } from 'app/shared/domain/page';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';

export abstract class AssignmentRepository {
  abstract getAll(page?: number, size?: number): Promise<Page<Correspondence>>;
  abstract assign(correspondenceIds: number[], officialId: number, observation: string): Promise<void>;
}
