import { Directive, inject, OnInit, signal } from '@angular/core';
import { FiltersStore } from '../filters/filters.store';
import { PaginationStore } from './pagination.store';

@Directive()
export abstract class BasePaginatedComponent<TModel, TFilter extends string> implements OnInit {
  protected pagination = inject(PaginationStore);
  protected filters = inject(FiltersStore<TFilter>);

  data = signal<TModel[]>([]);
  total = this.pagination.total;

  ngOnInit(): void {
    this.pagination.initFromUrl();
    this.load(this.pagination.page(), this.pagination.size());
  }

  abstract load(page: number, size: number): void;

  onSearch() {
    this.pagination.page.set(0);
    this.load(0, this.pagination.size());
  }

  onPageChange(event: any) {
    this.pagination.updatePage(event);
    this.load(this.pagination.page(), this.pagination.size());
  }
}
