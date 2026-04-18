import { Page } from 'app/shared/domain/page';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';

export abstract class ValidationRepository {
  abstract getAll(page?: number, size?: number): Promise<Page<Correspondence>>;
  abstract accept(id: number, description: string): Promise<void>;
  abstract reject(id: number, reason: string): Promise<void>;
  abstract externalDispatch(
    correspondenceId: number,
    destinataryUserId: number,
    comments: string,
    origenDependencyId: number,
    destinataryDependencyId: number,
  ): Promise<void>;
}
