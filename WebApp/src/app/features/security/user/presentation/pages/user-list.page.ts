import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PageEvent, MatPaginator } from '@angular/material/paginator';
import { UserListViewModel } from '../../application/view-models/user-list.viewmodel';
import { User } from '../../domain/entities/User';

@Component({
  standalone: true,
  selector: 'app-User-list',
  templateUrl: './User-list.page.html',
  styleUrl: './User-list.page.scss',
  providers: [UserListViewModel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatPaginator],
})
export class UserListPage {
  vm = inject(UserListViewModel);

  selectedField = '';

  ngOnInit() {
    this.vm.load();
  }

  onSearch(value: string) {
    this.vm.setFilter(this.selectedField, value);
    this.vm.load();
  }

  onFieldChange(event: Event) {
    this.selectedField = (event.target as HTMLSelectElement).value;
  }

  onPageChange(event: PageEvent) {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  openEditModal(role: User) {}

  onDelete(id: number) {
    this.vm.remove(id);
  }
}
