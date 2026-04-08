export interface ProcessTypeDependencyResponseDto {
  ProcessType: ProcessTypeRefDto[];
  Dependencies: DependencyRefDto[];
}

export interface ProcessTypeRefDto {
  ProcessTypeId: number;
  Name: string;
  Description: string;
}

export interface DependencyRefDto {
  DependencyId: number;
  Name: string;
  Code: string;
}