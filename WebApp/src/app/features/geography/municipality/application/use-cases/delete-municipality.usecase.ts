import { inject, Injectable } from "@angular/core";
import { MunicipalityRepository } from "../../domain/repositories/municipality-repository";

@Injectable()
export class DeleteMunicipalityUseCase {
  private repo = inject(MunicipalityRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
