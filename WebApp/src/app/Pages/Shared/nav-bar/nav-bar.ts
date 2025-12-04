import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { MENU_CONFIG } from '../../../core/menu/config/menu.config';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavBar {
  auth = inject(AuthService);

  menu = computed(() =>
    MENU_CONFIG.map((item) => ({
      ...item,
      children: item.children?.filter((child) => this.auth.hasAnyAuthority(child.required ?? [])),
    })).filter((item) => item.children && item.children.length > 0)
  );
}
