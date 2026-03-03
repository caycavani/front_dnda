import { CorrespondenceFilterField } from "../../constants/correspondence.constants";
import { Correspondence } from "../../domain/entities/correspondence.entity";
import { CorrespondenceRepository } from "../../domain/repositories/correspondence.repository";

export class SearchMailboxUseCase {
  constructor(private repository: CorrespondenceRepository) {}

  async execute(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    return this.repository.searchMailbox(field, value);
  }
}
