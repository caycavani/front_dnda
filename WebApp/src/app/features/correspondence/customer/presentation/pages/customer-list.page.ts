import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CustomerListViewModel } from '../../application/view-models/customer-list.viewmodel';

@Component({
  selector: 'app-customer-list-page',
  templateUrl: './customer-list.page.html',
  styleUrl: './customer-list.page.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CustomerListViewModel],
})
export class CustomerListPage implements OnInit{
  vm = inject(CustomerListViewModel);

  ngOnInit() {
    this.vm.load();
  }
}
