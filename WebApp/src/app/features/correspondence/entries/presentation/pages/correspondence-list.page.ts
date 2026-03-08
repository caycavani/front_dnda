import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject, OnInit } from '@angular/core';
import { CorrespondenceListViewModel } from '../../application/view-models/correspondence-list.viewmodel';
import { Dialog } from '@angular/cdk/dialog';
import { ToastrService } from 'ngx-toastr';
import { CorrespondenceModalComponent } from '../components/correspondence-create-modal/correspondence-create-modal.component';
import { firstValueFrom } from 'rxjs';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ENTRY_PROVIDERS } from '../../entry.providers';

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
  vm = inject(CorrespondenceListViewModel);
  dialog = inject(Dialog);
  toastr = inject(ToastrService);

  selectedField: CorrespondenceFilterField | null = null;

  constructor() {
    effect(() => {
      const notification = this.vm.notification();
      if (!notification) return;

      if (notification.type === 'success') {
        this.toastr.success(notification.message, 'OK');
      } else {
        this.toastr.error(notification.message, 'ERROR');
      }

      this.vm.clearNotification();
    });
  }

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
    const dialogRef = this.dialog.open(CorrespondenceModalComponent, {
      data: { mode: 'create' },
    });

    const result = await firstValueFrom(dialogRef.closed);
    if (!result) return;

    await this.vm.create(result);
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
