import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AuthFacade } from 'app/core/auth/application/auth.facade';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  authService = inject(AuthFacade);

  logout() {
    this.authService.logout();
  }
}
