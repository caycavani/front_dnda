import { inject } from "@angular/core";
import { Correspondence } from "../../domain/entities/correspondence.entity";
import { CorrespondenceRepository } from "../../domain/repositories/correspondence.repository";

export class GetCorrespondenceByStatusUseCase {
  private repo = inject(CorrespondenceRepository);

  async execute(status: number): Promise<Correspondence[]> {
    return this.repo.getByStatus(status);
  }
}
