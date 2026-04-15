import { UserSummary } from '../entities/user-summary';

export abstract class UserSummaryRepository {
  abstract getByDependency(dependencyId: number): Promise<UserSummary[]>;
}
