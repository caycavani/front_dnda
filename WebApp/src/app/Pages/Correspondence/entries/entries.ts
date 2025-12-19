import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { UserCreateModalComponent } from '../../Security/user/components/user-create/user-create-modal.component';
import { UserRolesModalComponent } from '../../Security/user/components/user-roles/user-roles-modal.component';
import { UserFilterField } from '../../Security/user/constants/user.constants';
import { UserModel } from '../../Security/user/models/user.model';
import { UserService } from '../../Security/user/services/user.service';
import { Dialog } from '@angular/cdk/dialog';
import { CorrespondenceService } from './services/correspondence.service';
import { CorrespondenceModel } from '../models/correspondence.moodel';
import { FiltersStore } from '../../Shared/filters/filters.store';
import { CorrespondenceFilterField } from './constants/correspondence.constants';
import { Observable } from 'rxjs';
import { CorrespondenceCreate } from './components/correspondence-create/correspondence-create';
//import { CorrespondenceCreate } from './components/correspondence-create/correspondence-create';

@Component({
  selector: 'app-entries',
  standalone: true,
  imports: [],
  templateUrl: './entries.html',
  styleUrl: './entries.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entries implements OnInit {
  private correspondenceService = inject(CorrespondenceService);
  private dialog = inject(Dialog);
  protected filters = inject(FiltersStore<CorrespondenceFilterField>);
  correspondenceData = signal<CorrespondenceModel[]>([]);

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

  openCreateModal() {
    const dialogRef = this.dialog.open<CorrespondenceModel>(CorrespondenceCreate);

    dialogRef.closed.subscribe((created) => {
      if (!created) return;

      alert('Correspondencia creada correctamente');

      this.correspondenceData.set([created, ...this.correspondenceData()]);
    });
  }
}
