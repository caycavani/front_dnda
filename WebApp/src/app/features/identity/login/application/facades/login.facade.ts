import { Injectable, inject } from '@angular/core';
import { LoginUseCase } from '../use-cases/login.usecase';
import { SessionFacade } from 'app/core/session/application/session.facade';
import { TokenStorage } from 'app/core/session/infrastructure/storage/token-storage.service';
import { AuthRepository } from '../../domain/repositories/auth.repository';

@Injectable({ providedIn: 'root' })
export class LoginFacade {
  private readonly loginUseCase = inject(LoginUseCase);
  private readonly repo = inject(AuthRepository);
  private readonly session = inject(SessionFacade);
  private readonly storage = inject(TokenStorage);

  async loginUser(username: string, password: string): Promise<void> {
    const token = await this.loginUseCase.execute(username, password);

    this.storage.setToken(token);

    const codes = await this.repo.getMyPermissions();

    this.storage.setPermissionCodes(codes);

    this.session.startSession(token, codes);
  }
}
