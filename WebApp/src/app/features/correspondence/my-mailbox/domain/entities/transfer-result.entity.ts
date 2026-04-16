/**
 * TODO: activar cuando el backend soporte respuesta granular por item.
 * Ver transferWithGranularResult en my-mailbox-http.repository.ts
 * El endpoint y payload no cambian, solo cambia la respuesta.
 */

export class TransferResultItem {
  constructor(
    public readonly correspondenceId: number,
    public readonly success: boolean,
    public readonly message: string,
  ) {}
}

export class TransferResult {
  constructor(
    public readonly total: number,
    public readonly successCount: number,
    public readonly failedCount: number,
    public readonly results: TransferResultItem[],
  ) {}

  get isFullSuccess(): boolean {
    return this.failedCount === 0;
  }

  get isFullFailure(): boolean {
    return this.successCount === 0;
  }

  get isPartial(): boolean {
    return this.successCount > 0 && this.failedCount > 0;
  }

  get successIds(): number[] {
    return this.results.filter((r) => r.success).map((r) => r.correspondenceId);
  }

  get failedItems(): TransferResultItem[] {
    return this.results.filter((r) => !r.success);
  }
}
