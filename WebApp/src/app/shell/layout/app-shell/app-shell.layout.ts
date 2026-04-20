import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageService } from 'app/core/i18n/language.service';
import { NotificationListenerComponent } from "app/shell/notifications/notification-listener.component";
import { USER_PROFILE_PROVIDERS } from 'app/features/identity/user-profile/application/user-profile.providers';
import { LayoutUserViewModel } from 'app/features/identity/user-profile/application/view-models/layout-user.viewmodel';
import { LayoutStateService } from 'app/shell/layout/layout-state.service';
import { Footer } from '../../../shared/ui/layout/footer/footer';
import { Header } from '../../../shared/ui/layout/header/header';
import { NavBar } from '../../../shared/ui/layout/nav-bar/nav-bar';

@Component({
  selector: 'app-shell-layout',
  standalone: true,
  imports: [Header, NavBar, Footer, RouterOutlet],
  templateUrl: './app-shell.layout.html',
  styleUrl: './app-shell.layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: USER_PROFILE_PROVIDERS,
})
export class AppShellComponent implements OnInit {
  private readonly lang = inject(LanguageService);
  private readonly vm = inject(LayoutUserViewModel);
  protected readonly layoutState = inject(LayoutStateService);

  ngOnInit(): void {
    this.vm.load();
  }
}
