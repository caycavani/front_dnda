import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { ApiResult } from 'app/core/api/contracts/api-result';
import { HttpClientService } from 'app/core/api/http-client.service';
import { ApiResultMapper } from 'app/shared/infrastructure/mappers/api.mapper';
import { environment } from 'environments/environment';

import { UserProfile } from '../../domain/entities/user-profile.entity';
import { UserProfileRepository } from '../../domain/repositories/user-profile.repository';
import { UserProfileDto } from '../dto/user-profile.dto';
import { UserProfileMapper } from '../mappers/user-profile.mapper';

@Injectable()
export class UserProfileHttpRepository implements UserProfileRepository {
  private readonly http = inject(HttpClientService);
  private readonly baseUrl = `${environment.api.auth}/api/v1/users`;

  async getMyInfo(): Promise<UserProfile> {
    const response = await firstValueFrom(
      this.http.get<ApiResult<UserProfileDto>>(`${this.baseUrl}/me/information`),
    );
    return ApiResultMapper.getData(response, UserProfileMapper.fromDto);
  }
}
