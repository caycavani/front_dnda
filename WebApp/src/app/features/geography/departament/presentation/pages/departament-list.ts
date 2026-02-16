import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { DepartamentListViewModel } from '../../application/view-models/departament-list.viewmodel';

@Component({
  selector: 'app-departament-list',
  imports: [],
  templateUrl: './departament-list.html',
  styleUrl: './departament-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [DepartamentListViewModel]
})
export class CountryListPage implements OnInit {
  vm = inject(DepartamentListViewModel);

  ngOnInit() {
    this.vm.load();
  }
}
