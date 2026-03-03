import { Injectable, signal, inject } from '@angular/core';
import { NavigationBuilder } from './navigation.builder';
import { NavigationItem } from './navigation.model';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly builder = inject(NavigationBuilder);

  private readonly _menu = signal<NavigationItem[]>([]);
  menu = this._menu.asReadonly();

  rebuild() {
    this._menu.set(this.builder.build());
  }
}
