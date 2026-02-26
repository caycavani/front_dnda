import { Correspondence } from '../entities/correspondence.entity';

export abstract class CorrespondenceRepository {
  abstract getAll(): Promise<Correspondence[]>;

  abstract getById(id: number): Promise<Correspondence>;

  abstract create(data: FormData): Promise<Correspondence>;

  abstract update(data: FormData): Promise<void>;

  abstract delete(id: number): Promise<void>;
}
