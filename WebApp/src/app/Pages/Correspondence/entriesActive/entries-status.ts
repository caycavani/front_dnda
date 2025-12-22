import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { UserFilterField } from '../../Security/user/constants/user.constants';
import { CorrespondenceModel } from './models/entries-status.model';
import { FiltersStore } from '../../Shared/filters/filters.store';
import { CorrespondenceFilterField } from './constants/entries-status.constants';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CorrespondenceService } from '../entries/services/correspondence.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-entries-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entries-status.html',
  styleUrl: './entries-status.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EntriesStatus implements OnInit {
  private correspondenceService = inject(CorrespondenceService);
  protected filters = inject(FiltersStore<CorrespondenceFilterField>);
  private route = inject(ActivatedRoute);
  correspondenceData = signal<CorrespondenceModel[]>([]);
  pageTitle = 'Radicación de Documentos';

  TITLE_MAP: Record<string, string> = {
    active: 'Radicados Activos',
    Inactive: 'Radicados Próximos a Vencer',
    expired: 'Radicados Finalizados',
  };

  queryMap: Record<CorrespondenceFilterField, (value: string) => Observable<CorrespondenceModel>> =
    {
      id: (v) => this.correspondenceService.getById(Number(v)),
      code: (v) => this.correspondenceService.getById(Number(v)),
    };

  ngOnInit() {
    const statusParam = this.route.snapshot.paramMap.get('status');

    if (!statusParam) {
      throw new Error('Estado no definido');
    }

    this.pageTitle = this.TITLE_MAP[statusParam] ?? 'Radicación de Documentos';


    let status!: number;

    switch (statusParam) {
      case 'active':
        status = 1;
        break;
      case 'Inactive':
        status = 2;
        break;
      case 'expired':
        status = 3;
        break;
      default:
        throw new Error('Estado inválido');
    }

    this.correspondenceService.getByStatus(status).subscribe((d) => this.correspondenceData.set(d));
  }

  setFilterFieldEvent(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.filters.setField(value as UserFilterField);
  }

  onSearch() {
    const value = this.filters.filterValue();
    const field: CorrespondenceFilterField | '' = this.filters.filterField();
    if (!value || field === '') {
      this.correspondenceService.getAll().subscribe((data) => {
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
