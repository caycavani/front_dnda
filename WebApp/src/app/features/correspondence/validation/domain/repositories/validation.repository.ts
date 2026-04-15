import { Page } from 'app/shared/domain/page';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { UserSummary } from '../entities/user-summary';

export abstract class ValidationRepository {
  abstract getAll(page?: number, size?: number): Promise<Page<Correspondence>>;
  abstract accept(id: number, userId: number, description: string): Promise<void>;
  abstract reject(id: number, reason: string): Promise<void>;
  abstract getUsersByDependency(dependencyId: number): Promise<UserSummary[]>;
}
