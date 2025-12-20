import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { UserFilterField } from '../../Security/user/constants/user.constants';
import { Dialog } from '@angular/cdk/dialog';
import { CorrespondenceModel } from './models/area-mailbox.moodel';
import { FiltersStore } from '../../Shared/filters/filters.store';
import { CorrespondenceFilterField } from './constants/area-mailbox.constants';
import { Observable } from 'rxjs';
import { AreaMailboxService } from './services/area-mailbox.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-area-mailbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './area-mailbox.html',
  styleUrl: './area-mailbox.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AreaMailbox implements OnInit {
  private areaMailBoxService = inject(AreaMailboxService);
  protected filters = inject(FiltersStore<CorrespondenceFilterField>);
  correspondenceData = signal<CorrespondenceModel[]>([]);

  queryMap: Record<CorrespondenceFilterField, (value: string) => Observable<CorrespondenceModel>> =
    {
      id: (v) => this.areaMailBoxService.getById(Number(v)),
      code: (v) => this.areaMailBoxService.getById(Number(v)),
    };

  ngOnInit() {
    this.areaMailBoxService.getAll().subscribe((d) => this.correspondenceData.set(d));
  }

  setFilterFieldEvent(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as UserFilterField);
  }

  onSearch() {
    const value = this.filters.filterValue();
    const field: CorrespondenceFilterField | '' = this.filters.filterField();
    if (!value || field === '') {
      this.areaMailBoxService.getAll().subscribe((data) => {
        this.correspondenceData.set(data);
      });
      return;
    }

    const searchFn = this.queryMap[field];
    console.log(searchFn);

    searchFn(value).subscribe({
      next: (result) => this.correspondenceData.set([result]),
      error: () => this.correspondenceData.set([]),
    });
  }

  getStatePercentage(stateInDays: string): number {
    if (!stateInDays) return 0;

    const [used, total] = stateInDays.split('/').map(Number);

    if (!total || total === 0) return 0;

    const percentage = Math.min((used / total) * 100, 100);

    return Number(percentage.toFixed(2));
  }

  getStateClass(stateInDays: string): string {
    const percentage = this.getStatePercentage(stateInDays);

    if (percentage <= 40) return 'state-green';
    if (percentage <= 80) return 'state-yellow';
    return 'state-red';
  }
}
