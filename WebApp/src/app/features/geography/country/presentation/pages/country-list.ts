import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { CountryListViewModel } from '../../application/view-models/country-list.viewmodel';

@Component({
  selector: 'app-country',
  imports: [],
  templateUrl: './country-list.html',
  styleUrl: './country-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CountryListViewModel]
})
export class CountryListPage implements OnInit {
  vm = inject(CountryListViewModel);

  ngOnInit() {
    this.vm.load();
  }
}
