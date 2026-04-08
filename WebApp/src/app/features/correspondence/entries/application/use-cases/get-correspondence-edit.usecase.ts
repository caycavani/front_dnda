import { inject, Injectable } from "@angular/core";
import { CorrespondenceRepository } from "../../domain/repositories/correspondence.repository";
import { CorrespondenceDetail } from "../../domain/entities/correspondence-detail";

@Injectable()
export class GetCorrespondenceEditUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(id: number): Promise<CorrespondenceDetail> {
    if (!id) throw new Error('CORRESPONDENCE_ID_REQUIRED');
    return await this.repository.getEditById(id);
  }
}
