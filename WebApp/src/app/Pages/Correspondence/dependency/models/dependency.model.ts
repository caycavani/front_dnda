export interface DependencyModel {
  dependencyId: number;
  name: string;
  code: string;
}

export interface DependencyUpsertRequest {
  name: string;
  code: string;
}

export interface DependencyRefDto {
  id: number;
  name: string;
}
