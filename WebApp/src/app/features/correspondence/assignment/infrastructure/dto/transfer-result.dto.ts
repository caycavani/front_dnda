/**
 * TODO: activar cuando el backend soporte respuesta granular por item.
 * Ver transferWithGranularResult en assignment-http.repository.ts
 * El endpoint y payload no cambian, solo cambia la respuesta.
 */

export interface TransferResultItemDto {
  CorrespondenceId: number;
  Success: boolean;
  Message: string;
}

export interface TransferResultDto {
  Total: number;
  Success: number;
  Failed: number;
  Results: TransferResultItemDto[];
}
