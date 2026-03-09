import { Dialog } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  OnInit,
  signal,
} from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { firstValueFrom } from 'rxjs';
import { CorrespondenceListViewModel } from '../../application/view-models/correspondence-list.viewmodel';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { ENTRY_PROVIDERS } from '../../entry.providers';
import { CorrespondenceModalComponent } from '../components/correspondence-create-modal/correspondence-create-modal.component';
import { Notification } from 'app/core/ui/notifications/notification.model';

@Component({
  standalone: true,
  selector: 'app-correspondence-list',
  templateUrl: './correspondence-list.page.html',
  styleUrl: './correspondence-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatPaginatorModule],
  providers: [ENTRY_PROVIDERS],
})
export class CorrespondenceListPage implements OnInit {
  private readonly injector = inject(Injector);

  vm = inject(CorrespondenceListViewModel);
  dialog = inject(Dialog);

  selectedField: CorrespondenceFilterField | null = null;

  ngOnInit(): void {
    this.vm.load();
  }

  onSearch(value: CorrespondenceFilterField) {
    this.vm.search(this.selectedField, value);
    this.vm.load();
  }

  onPageChange(event: PageEvent): void {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  onFieldChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedField = value ? (value as CorrespondenceFilterField) : null;
  }

  async openCreateModal() {
    const dialogRef = this.dialog.open<Correspondence>(CorrespondenceModalComponent, {
      data: { mode: 'create' },
      injector: this.injector,
    });

    const result = await firstValueFrom(dialogRef.closed);
    if (!result) return;

    this.vm.addToList(result);
  }

  async openEditModal(entity: Correspondence) {
    const dialogRef = this.dialog.open(CorrespondenceModalComponent, {
      data: { mode: 'edit', correspondence: entity },
    });

    const result = await firstValueFrom(dialogRef.closed);
    if (!result) return;

    await this.vm.update(entity.id!, result);
  }

  remove(id: number) {
    this.vm.remove(id);
  }
}
