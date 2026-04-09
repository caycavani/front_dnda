import { Page } from 'app/shared/domain/page';
import { Correspondence } from 'app/features/correspondence/_shared/domain/entities/correspondence.entity';

export abstract class MyMailboxRepository {
  abstract getAll(page?: number, size?: number): Promise<Page<Correspondence>>;
  abstract giveOutput(correspondenceIds: number[], observations: string): Promise<void>;
  // TODO: confirmar firma completa con backend (destino, tipo de transferencia, etc.)
  abstract transfer(correspondenceId: number): Promise<void>;
}
