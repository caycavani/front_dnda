import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NavigationService } from 'app/shell/navigation/navigation.service';
import { NavigationItem } from 'app/shell/navigation/navigation.model';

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
  private router = inject(Router);

  menu = this.navigation.menu;

  toggle(module: NavigationItem) {
    this.openModules.update((state) => {
      const newState: Record<string, boolean> = {};

      for (const key of Object.keys(state)) {
        newState[key] = false;
      }

      newState[module.label] = !state[module.label];

      return newState;
    });
  }

  isModuleOpen(mod: NavigationItem): boolean {
    return this.openModules()[mod.label] === true;
  }

  isChildActive(route?: string): boolean {
    if (!route) return false;
    return this.router.url.startsWith(route);
  }
}
