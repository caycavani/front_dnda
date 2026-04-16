import { Page } from 'app/shared/domain/page';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';
import { TransferResult } from '../entities/transfer-result.entity';

export abstract class MyMailboxRepository {
  abstract getAll(page?: number, size?: number): Promise<Page<Correspondence>>;

  abstract giveOutput(correspondenceIds: number[], observations: string): Promise<void>;

  abstract transfer(
    correspondenceIds: number[],
    toUserId: number,
    comments: string,
    fromDependencyId: number,
    toDependencyId: number,
  ): Promise<void>;

  /**
   * TODO: activar cuando el backend soporte respuesta granular por item.
   * Reemplazar transfer por este método en el ViewModel.
   * El endpoint y payload no cambian, solo cambia la respuesta.
   */
  abstract transferWithGranularResult(
    correspondenceIds: number[],
    toUserId: number,
    comments: string,
    fromDependencyId: number,
    toDependencyId: number,
  ): Promise<TransferResult>;
}
