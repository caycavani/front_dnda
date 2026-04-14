import { EmailAttachment } from '../../domain/entities/email-attachment.entity';
import { Email } from '../../domain/entities/email.entity';
import { EmailAttachmentDto } from '../dto/email-attachment.dto';
import { EmailResponseDto } from '../dto/email-response.dto';

export class EmailMapper {
  static toDomain(dto: EmailResponseDto): Email {
    return {
      id:               dto.Id,
      subject:          dto.Subject,
      from:             dto.From,
      fromName:         dto.FromName,
      hasAttachments:   dto.HasAttachments,
      receivedDateTime: new Date(dto.ReceivedDateTime),
      body:             dto.Body,
    };
  }

  static toDomainList(dtos: EmailResponseDto[]): Email[] {
    return dtos.map((dto) => EmailMapper.toDomain(dto));
  }

  static attachmentToDomain(dto: EmailAttachmentDto): EmailAttachment {
    return {
      id:          dto.Id,
      name:        dto.Name,
      contentType: dto.ContentType,
      size:        dto.Size,
    };
  }

  static attachmentToDomainList(dtos: EmailAttachmentDto[]): EmailAttachment[] {
    return dtos.map((dto) => EmailMapper.attachmentToDomain(dto));
  }
}
