export class DashboardReport {
  constructor(
    public readonly totalActives: number,
    public readonly totalActivesPercentage: number,
    public readonly totalExpired: number,
    public readonly totalExpiredPercentage: number,
    public readonly totalFinished: number,
    public readonly totalFinishedPercentage: number,
    public readonly total: number,
  ) {}
}
