import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { ProcessTypeListViewModel } from '../../application/view-models/process-type-list.viewmodel';

@Component({
  selector: 'app-process-type-list-page',
  templateUrl: './process-type-list.page.html',
  styleUrl: './process-type-list.page.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProcessTypeListViewModel],
})
export class ProcessTypeListPage implements OnInit {
  vm = inject(ProcessTypeListViewModel);

  ngOnInit(): void {
    this.vm.load();
  }
}
