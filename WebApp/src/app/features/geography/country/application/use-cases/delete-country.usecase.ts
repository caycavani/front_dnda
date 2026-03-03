import { inject, Injectable } from "@angular/core";
import { CountryRepository } from "../../domain/repositories/country.repository";

@Injectable({ providedIn: 'root' })
export class DeleteCountryUseCase {
  private readonly repo = inject(CountryRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
