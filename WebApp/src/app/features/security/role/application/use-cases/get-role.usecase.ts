import { inject, Injectable } from "@angular/core";
import { RoleRepository } from "app/features/security/domain/repositories/role.repository";

@Injectable()
export class GetRoleUseCase {
  private repo = inject(RoleRepository);
  execute(id: number) {
    return this.repo.getRole(id);
  }
}
