import { inject, Injectable, signal } from "@angular/core";
import { CorrespondenceFacade } from "../facades/correspondence.facade";
import { CorrespondenceDetail } from "../../domain/entities/correspondence-detail";

@Injectable()
export class CorrespondenceModalViewModel {
  private readonly facade = inject(CorrespondenceFacade);

  loading = signal(false);
  detail = signal<CorrespondenceDetail | null>(null);

  async loadDetail(id: number): Promise<void> {
    this.loading.set(true);
    try {
      const result = await this.facade.getCorrespondencesEdit(id);
      this.detail.set(result);
    } finally {
      this.loading.set(false);
    }
  }
}
