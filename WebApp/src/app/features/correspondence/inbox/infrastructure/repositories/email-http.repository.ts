import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { PaginatedApiResult } from 'app/core/api/contracts/paginated-api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { Page } from 'app/shared/domain/page';
import { PageMapper } from 'app/shared/infrastructure/mappers/page.mapper';
import { environment } from 'environments/environment';

import { EmailAttachment } from '../../domain/entities/email-attachment.entity';
import { Email } from '../../domain/entities/email.entity';
import { EmailQueryRequest, EmailRepository } from '../../domain/repositories/email.repository';
import { EmailAttachmentDto } from '../dto/email-attachment.dto';
import { EmailResponseDto } from '../dto/email-response.dto';
import { EmailMapper } from '../mappers/email.mapper';

@Injectable()
export class EmailHttpRepository implements EmailRepository {
  private readonly http    = inject(HttpClientService);
  private readonly url     = `${environment.api.correspondenceManager}/api/v1/emails`;

  // ARCHITECTURAL EXCEPTION: HttpClientService does not expose responseType: 'blob'
  // (see HttpClientService — only returns Observable<T> with JSON responses).
  // HttpClient is used directly here solely for the binary download endpoint.
  // All other methods in this class use HttpClientService per handbook §4.3.
  private readonly rawHttp = inject(HttpClient);

  async getUnreadEmails(query: EmailQueryRequest): Promise<Page<Email>> {
    const params: Record<string, string | number | boolean> = {
      pageNumber: query.pageNumber,
      pageSize:   query.pageSize,
    };

    if (query.startDate) params['startDate'] = query.startDate.toISOString();
    if (query.endDate)   params['endDate']   = query.endDate.toISOString();

    const response = await firstValueFrom(
      this.http.get<ApiResult<PaginatedApiResult<EmailResponseDto>>>(
        `${this.url}/unread`,
        { params },
      ),
    );

    return PageMapper.fromApiResult(response, EmailMapper.toDomain);
  }

  async getAttachments(messageId: string): Promise<EmailAttachment[]> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<EmailAttachmentDto[]>>(
        `${this.url}/attachments`,
        { params: { messageId } },
      ),
    );

    return EmailMapper.attachmentToDomainList(response.Data);
  }

  async markAsRead(messageId: string): Promise<boolean> {
    // ARCHITECTURAL EXCEPTION: HttpClientService does not expose a patch() method.
    // rawHttp (HttpClient) is used here for the same reason as downloadAttachment.
    const response = await firstValueFrom(
      this.rawHttp.patch<ApiResult<boolean>>(
        `${this.url}/read`,
        null,
        { params: { messageId } },
      ),
    );

    return response.Data;
  }

  async markAsUnread(messageId: string): Promise<boolean> {
    // ARCHITECTURAL EXCEPTION: rawHttp used (no patch() in HttpClientService). See handbook §4.3.
    const response = await firstValueFrom(
      this.rawHttp.patch<ApiResult<boolean>>(
        `${this.url}/unread`,
        null,
        { params: { messageId } },
      ),
    );
    return response.Data;
  }

  async downloadAttachment(messageId: string, attachmentId: string): Promise<Blob> {
    // ARCHITECTURAL EXCEPTION: uses HttpClient directly (not HttpClientService)
    // because responseType: 'blob' is required for binary FileResult responses
    // and HttpClientService only supports JSON responses. See handbook §4.3.
    return firstValueFrom(
      this.rawHttp.get(
        `${this.url}/attachments/download`,
        {
          params:       { messageId, attachmentId },
          responseType: 'blob',
        },
      ),
    );
  }

  async downloadEml(messageId: string): Promise<Blob> {
    // ARCHITECTURAL EXCEPTION: rawHttp used for blob response. See handbook §4.3.
    return firstValueFrom(
      this.rawHttp.get(
        `${this.url}/download-eml`,
        {
          params:       { messageId },
          responseType: 'blob',
        },
      ),
    );
  }
}
