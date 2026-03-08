import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { Correspondence } from '../entities/correspondence.entity';
import { Page } from 'app/shared/domain/page';

export abstract class CorrespondenceRepository {
  abstract getAll(page?: number | null, size?: number | null): Promise<Page<Correspondence>>;

  abstract getById(id: number): Promise<Correspondence>;

  abstract create(data: FormData): Promise<Correspondence>;

  abstract update(data: FormData): Promise<void>;

  abstract delete(id: number): Promise<void>;

  abstract searchMailbox(
    field: CorrespondenceFilterField,
    value: string,
  ): Promise<Correspondence[]>;

  abstract getByStatus(status: number): Promise<Correspondence[]>;
}
