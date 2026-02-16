import { Municipality } from "../entities/municipality";

export abstract class MunicipalityRepository {
  abstract getAll(): Promise<Municipality[]>;
  abstract getById(id: number): Promise<Municipality>;
  abstract create(municipality: Municipality): Promise<Municipality>;
  abstract update(municipality: Municipality): Promise<void>;
  abstract delete(id: number): Promise<void>;
}
