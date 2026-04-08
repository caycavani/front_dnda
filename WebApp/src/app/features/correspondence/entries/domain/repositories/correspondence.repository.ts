import { Page } from 'app/shared/domain/page';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { Correspondence } from '../entities/correspondence.entity';
import { CorrespondenceRequest } from '../entities/correspondence-request';
import { CorrespondenceDetail } from '../entities/correspondence-detail';

export abstract class CorrespondenceRepository {
  abstract getAll(page?: number | null, size?: number | null): Promise<Page<Correspondence>>;

  abstract getById(id: number): Promise<Correspondence>;

  abstract getEditById(id: number): Promise<CorrespondenceDetail>;

  abstract create(data: FormData): Promise<Correspondence>;

  abstract createTwo(request: CorrespondenceRequest): Promise<Correspondence>;

  abstract update(data: FormData): Promise<void>;

  abstract updateTwo(id: number, request: CorrespondenceRequest): Promise<void>;

  abstract delete(id: number): Promise<void>;

  abstract searchMailbox(
    field: CorrespondenceFilterField,
    value: string,
  ): Promise<Correspondence[]>;

  abstract getByStatus(status: number): Promise<Correspondence[]>;
}
