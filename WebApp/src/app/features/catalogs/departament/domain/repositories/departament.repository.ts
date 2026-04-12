import { Page } from 'app/shared/domain/page';
import { Departament } from '../entities/departament.entity';

export abstract class DepartamentRepository {
  abstract findAll(page?: number, size?: number): Promise<Page<Departament>>;
  abstract findById(id: number): Promise<Departament>;
  abstract create(data: Omit<Departament, 'departamentId' | 'countryName' | 'stateName'>): Promise<Departament>;
  abstract update(departament: Departament): Promise<string>;
  abstract remove(id: number): Promise<void>;
}
