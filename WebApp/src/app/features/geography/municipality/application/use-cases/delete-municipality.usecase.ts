import { inject, Injectable } from "@angular/core";
import { MunicipalityRepository } from "../../domain/repositories/municipality-repository";

@Injectable({ providedIn: 'root' })
export class DeleteMunicipalityUseCase {
  private readonly repo = inject(MunicipalityRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
