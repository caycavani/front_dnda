import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MENU_CONFIG } from '../../../core/menu/config/menu.config';
import { MenuItem } from '../../../core/menu/models/menu.model';
import { NavigationService } from 'app/shell/navigation/navigation.service';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavBar {
  navigation = inject(NavigationService);
  openModules = signal<Record<string, boolean>>({});

  menu = this.navigation.menu;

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
