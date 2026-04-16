import { TransferResult, TransferResultItem } from '../../domain/entities/transfer-result.entity';
import { TransferResultDto } from '../dto/transfer-result.dto';

export class TransferResultMapper {
  static toDomain(dto: TransferResultDto): TransferResult {
    return new TransferResult(
      dto.Total,
      dto.Success,
      dto.Failed,
      dto.Results.map(
        (item) => new TransferResultItem(item.CorrespondenceId, item.Success, item.Message),
      ),
    );
  }
}
