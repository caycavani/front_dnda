import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SessionFacade } from 'app/core/session/application/session.facade';
import { LayoutUserViewModel } from 'app/features/identity/user-profile/application/view-models/layout-user.viewmodel';
import { LayoutStateService } from 'app/shell/layout/layout-state.service';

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
  protected readonly layoutState = inject(LayoutStateService);

  logout() {
    this.authService.endSession();
  }
}
