import { inject, Injectable } from "@angular/core";
import { ModuleRepository } from "../../domain/repositories/module-repository";

@Injectable({ providedIn: 'root' })
export class DeleteModuleUseCase {
  private readonly repo = inject(ModuleRepository);

  execute(id: number): Promise<void> {
    return this.repo.delete(id);
  }
}
