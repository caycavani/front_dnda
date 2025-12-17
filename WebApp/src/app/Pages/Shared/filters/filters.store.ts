import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FiltersStore<TFilter extends string> {
  filterField = signal<TFilter | ''>('');
  filterValue = signal<string>('');

  setField(field: TFilter | '') {
    this.filterField.set(field);
  }

  setValue(value: string) {
    this.filterValue.set(value);
  }
}
