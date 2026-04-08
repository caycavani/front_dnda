import { inject, Injectable } from '@angular/core';
import { NavigationItem } from './navigation.model';
import { PermissionService } from 'app/core/session/application/permission.service';
import { NAV_CATALOG, NavCatalogItem } from './navigation-catalog';

@Injectable({ providedIn: 'root' })
export class NavigationBuilder {
  private readonly permission = inject(PermissionService);

  build(): NavigationItem[] {
    return NAV_CATALOG.map((item) => this.buildItem(item)).filter(
      (item): item is NavigationItem => item !== null,
    );
  }

  private buildItem(item: NavCatalogItem): NavigationItem | null {
    if (item.children) {
      const children = item.children
        .map((child) => this.buildItem(child))
        .filter((c): c is NavigationItem => c !== null);

      if (children.length === 0) return null;

      return { label: item.label, icon: item.icon, children };
    }

    if (item.permission && !this.permission.has(item.permission)) {
      return null;
    }

    return { label: item.label, icon: item.icon, route: item.route };
  }
}
