import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MunicipalityListViewModel } from '../../application/view-models/municipality-list.viewmodel';

@Component({
  selector: 'app-municipality-list',
  imports: [],
  templateUrl: './municipality-list.html',
  styleUrl: './municipality-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [MunicipalityListViewModel]
})
export class CountryListPage implements OnInit {
  vm = inject(MunicipalityListViewModel);

  ngOnInit() {
    this.vm.load();
  }
}
