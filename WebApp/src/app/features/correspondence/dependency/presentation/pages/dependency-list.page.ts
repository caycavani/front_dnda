import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { DependencyListViewModel } from '../../application/view-models/dependency-list.viewmodel';

@Component({
  selector: 'app-dependency-list-page',
  templateUrl: './dependency-list.page.html',
  styleUrl: './dependency-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  providers: [DependencyListViewModel],
})
export class DependencyListPage implements OnInit {
  vm = inject(DependencyListViewModel);

  ngOnInit() {
    this.vm.load();
  }
}
