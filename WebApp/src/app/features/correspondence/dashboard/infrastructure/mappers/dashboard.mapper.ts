import { DashboardReportDto } from '../dto/dashboard-report.dto';
import { DashboardReport } from '../../domain/entities/dashboard-report';

export class DashboardMapper {
  static fromDto(dto: DashboardReportDto): DashboardReport {
    return new DashboardReport(
      dto.TotalActives,
      dto.TotalActivesPercentage,
      dto.TotalExpirated,
      dto.TotalExpiratedPercentage,
      dto.TotalFinished,
      dto.TotalFinishedPercentage,
      dto.Total,
    );
  }
}
