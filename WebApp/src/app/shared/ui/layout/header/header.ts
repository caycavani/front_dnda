import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SessionFacade } from 'app/core/session/application/session.facade';
import { LayoutUserViewModel } from 'app/features/identity/user-profile/application/view-models/layout-user.viewmodel';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  authService = inject(SessionFacade);
  protected readonly vm = inject(LayoutUserViewModel);

  logout() {
    this.authService.endSession();
  }
}
