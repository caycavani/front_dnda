import { Injectable, inject } from '@angular/core';
import { LoginUseCase } from '../use-cases/login.usecase';
import { SessionFacade } from 'app/core/session/application/session.facade';
import { TokenStorage } from 'app/core/session/infrastructure/storage/token-storage.service';

@Injectable({ providedIn: 'root' })
export class LoginFacade {
  private readonly login = inject(LoginUseCase);
  private readonly session = inject(SessionFacade);
  private readonly storage = inject(TokenStorage);

  async loginUser(username: string, password: string): Promise<void> {
    const token = await this.login.execute(username, password);

    this.storage.setToken(token);
    this.session.startSession(token);
  }
}
