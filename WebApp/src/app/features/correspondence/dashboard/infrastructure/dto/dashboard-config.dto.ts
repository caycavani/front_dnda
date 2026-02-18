export interface DashboardConfigDto {
  widgets: {
    id: string;
    type: string;
    order: number;
  }[];
}
