import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { UserFilterField } from '../../Security/user/constants/user.constants';
import { Dialog } from '@angular/cdk/dialog';
import { CorrespondenceService } from './services/correspondence.service';
import { CorrespondenceModel } from './models/correspondence.moodel';
import { FiltersStore } from '../../Shared/filters/filters.store';
import { CorrespondenceFilterField } from './constants/correspondence.constants';
import { Observable } from 'rxjs';
import { CorrespondenceCreate } from './components/correspondence-create/correspondence-create';
import { ToastrService } from 'ngx-toastr';
import { DialogResult } from './constants/dialog-result.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-entries',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entries.html',
  styleUrl: './entries.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entries implements OnInit {
  private correspondenceService = inject(CorrespondenceService);
  private dialog = inject(Dialog);
  protected filters = inject(FiltersStore<CorrespondenceFilterField>);
  correspondenceData = signal<CorrespondenceModel[]>([]);
  private toastr = inject(ToastrService);

  queryMap: Record<CorrespondenceFilterField, (value: string) => Observable<CorrespondenceModel>> =
    {
      id: (v) => this.correspondenceService.getById(Number(v)),
      code: (v) => this.correspondenceService.getById(Number(v)),
    };

  ngOnInit() {
    this.correspondenceService.getAll().subscribe((d) => this.correspondenceData.set(d));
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

  private reloadData(): void {
    this.correspondenceService.getAll().subscribe({
      next: (data) => this.correspondenceData.set(data),
      error: () => this.correspondenceData.set([]),
    });
  }

  private openModal(config: {
    mode: 'create' | 'edit';
    correspondence?: CorrespondenceModel;
    successMessage: (data: CorrespondenceModel) => string;
  }) {
    const dialogRef = this.dialog.open<DialogResult<CorrespondenceModel>>(CorrespondenceCreate, {
      data: {
        mode: config.mode,
        correspondence: config.correspondence,
      },
    });

    dialogRef.closed.subscribe((result) => {
      if (!result) return;

      if (result.error) {
        this.toastr.error('Ocurrió un error. Intenta nuevamente.', 'Error');
        console.error(result.error);
        return;
      }

      this.toastr.success(config.successMessage(result.data!), 'Éxito');

      this.reloadData();
    });
  }

  openCreateModal() {
    this.openModal({
      mode: 'create',
      successMessage: (data) => `Entrada creada con radicado: ${data.RadicationCode}`,
    });
  }

  openEditModal(data: CorrespondenceModel) {
    this.openModal({
      mode: 'edit',
      correspondence: data,
      successMessage: () => `Entrada: ${data.RadicationCode} actualizada correctamente.`,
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
