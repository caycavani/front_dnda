import { inject, Injectable } from "@angular/core";
import { CountryRepository } from "../../domain/repositories/country.repository";

@Injectable()
export class DeleteCountryUseCase {
  private repo = inject(CountryRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
