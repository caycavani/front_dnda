import { Page } from 'app/shared/domain/page';
import { Municipality } from '../entities/municipality.entity';

export abstract class MunicipalityRepository {
  abstract findAll(page?: number, size?: number): Promise<Page<Municipality>>;
  abstract findById(id: number): Promise<Municipality>;
  abstract create(data: Omit<Municipality, 'municipalityId' | 'departamentName' | 'stateName'>): Promise<Municipality>;
  abstract update(municipality: Municipality): Promise<string>;
  abstract remove(id: number): Promise<void>;
}
