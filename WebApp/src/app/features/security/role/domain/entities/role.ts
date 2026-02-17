import { Permission } from "app/features/security/permission/domain/entities/permission";

export class Role {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly description: string,
    public readonly state: boolean,
    public readonly permissions: Permission[] = []
  ) {}
}
