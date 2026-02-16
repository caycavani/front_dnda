import { Departament } from "../entities/departament";

export abstract class DepartamentRepository {
  abstract getAll(): Promise<Departament[]>;
  abstract getById(id: number): Promise<Departament>;
  abstract create(Departament: Departament): Promise<Departament>;
  abstract update(Departament: Departament): Promise<void>;
  abstract delete(id: number): Promise<void>;
}
