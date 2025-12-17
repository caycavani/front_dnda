import { Injectable, signal, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PageEvent } from '@angular/material/paginator';

@Injectable({ providedIn: 'root' })
export class PaginationStore {
  page = signal(0);
  size = signal(10);
  total = signal(0);

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  initFromUrl() {
    this.page.set(Number(this.route.snapshot.queryParamMap.get('page')) || 0);
    this.size.set(Number(this.route.snapshot.queryParamMap.get('size')) || 10);
  }

  updateFromServer(totalElements: number) {
    this.total.set(totalElements);
  }

  updatePage(event: PageEvent) {
    this.page.set(event.pageIndex);
    this.size.set(event.pageSize);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        page: event.pageIndex,
        size: event.pageSize,
      },
      queryParamsHandling: 'merge',
    });
  }

  updateTotal(newTotal: number) {
    this.total.set(newTotal);
  }
}
