export interface Dependency {
  dependencyId: number;
  name: string;
  code: string;
}

export interface DependencyUpsertRequest {
  name: string;
  code: string;
}
