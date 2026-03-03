import { inject, Injectable } from '@angular/core';
import { Route, Router } from '@angular/router';
import { NavigationItem } from './navigation.model';
import { PermissionService } from 'app/core/session/application/permission.service';

@Injectable({ providedIn: 'root' })
export class NavigationBuilder {
  private readonly router = inject(Router);
  private readonly permission = inject(PermissionService);

  build(): NavigationItem[] {
    return this.extractRoutes(this.router.config);
  }

  private extractRoutes(routes: Route[], parentPath = ''): NavigationItem[] {
    const items: NavigationItem[] = [];

    for (const route of routes) {
      const fullPath = this.join(parentPath, route.path);

      const menu = route.data?.['menu'];
      const permissions = route.data?.['permissions'] as string[] | undefined;

      if (menu) {
        if (permissions && !this.permission.hasAny(permissions)) {
          continue;
        }

        items.push({
          label: menu.label,
          icon: menu.icon,
          route: fullPath,
        });
      }

      if (route.children) {
        const children = this.extractRoutes(route.children, fullPath);
        items.push(...children);
      }
    }

    return items;
  }

  private join(parent: string, path?: string): string {
    if (!path) return parent;
    return `${parent}/${path}`.replace(/\/\/+/g, '/');
  }
}
