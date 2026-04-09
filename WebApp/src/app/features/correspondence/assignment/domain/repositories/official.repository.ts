import { Official } from '../entities/official';

export abstract class OfficialRepository {
  abstract getAll(): Promise<Official[]>;
}
