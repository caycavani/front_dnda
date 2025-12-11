import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { MENU_CONFIG } from '../../../core/menu/config/menu.config';
import { MenuItem } from '../../../core/menu/models/menu.model';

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
  private router = inject(Router);
  openModules = signal<Record<string, boolean>>({});

  menu = computed(() =>
    MENU_CONFIG.map((item) => ({
      ...item,
      children: item.children?.filter((child) => this.auth.hasAnyAuthority(child.required ?? [])),
    })).filter((item) => item.children && item.children.length > 0)
  );

  toggle(module: MenuItem) {
    this.openModules.update((state) => {
      const newState: Record<string, boolean> = {};

      for (const key of Object.keys(state)) {
        newState[key] = false;
      }

      newState[module.label] = !state[module.label];

      return newState;
    });
  }

  isModuleOpen(mod: MenuItem): boolean {
    return this.openModules()[mod.label] === true;
  }

  isChildActive(route?: string): boolean {
    if (!route) return false;
    return this.router.url.startsWith(route);
  }
}
