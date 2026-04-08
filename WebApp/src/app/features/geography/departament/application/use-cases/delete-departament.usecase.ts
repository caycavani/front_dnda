import { inject, Injectable } from "@angular/core";
import { DepartamentRepository } from "../../domain/repositories/departament-repository";

@Injectable({ providedIn: 'root' })
export class DeleteDepartamentUseCase {
  private readonly repo = inject(DepartamentRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
