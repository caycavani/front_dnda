export interface EmailQueryRequestDto {
  startDate?:  string;  // ISO string, optional
  endDate?:    string;  // ISO string, optional
  pageNumber:  number;  // zero-based
  pageSize:    number;
}
