import { Dialog } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject, Injector, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { Role } from 'app/features/security/domain/entities/role';
import { firstValueFrom } from 'rxjs';
import { ROLE_PROVIDERS } from '../../application/role.providers';
import { RoleListViewModel } from '../../application/view-models/role-list.viewmodel';
import { RoleCreateModalComponent } from '../components/role-create-modal/role-create-modal.component';

@Component({
  selector: 'app-role-list',
  standalone: true,
  templateUrl: './role-list.page.html',
  styleUrl: './role-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ROLE_PROVIDERS],
  imports: [MatPaginator],
})
export class RoleListPage implements OnInit {
  vm = inject(RoleListViewModel);
  dialog = inject(Dialog);
  selectedField = '';
  private readonly matDialog = inject(MatDialog);
  private readonly injector = inject(Injector);

  ngOnInit() {
    this.vm.load();
  }

  onPageChange(event: PageEvent) {
    this.vm.changePage(event.pageIndex, event.pageSize);
  }

  onDelete(id: number) {
    this.vm.remove(id);
  }

  onSearch(value: string) {
    this.vm.setFilter(this.selectedField, value);
    this.vm.load();
  }

  onFieldChange(event: Event) {
    this.selectedField = (event.target as HTMLSelectElement).value;
  }

  async openCreateModal(): Promise<void> {
    const dialogRef = this.matDialog.open(RoleCreateModalComponent, {
      data: { mode: 'create' },
      injector: this.injector,
      width: '90vw',
      maxWidth: '900px',
      maxHeight: '85vh',
      panelClass: 'custom-dialog',
      disableClose: true,
    });

    const result: Role | null = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.load();
  }
  async openEditModal(role: Role): Promise<void> {
    const dialogRef = this.matDialog.open(RoleCreateModalComponent, {
      data: { mode: 'edit', role },
      injector: this.injector,
      width: '90vw',
      maxWidth: '900px',
      maxHeight: '85vh',
      panelClass: 'custom-dialog',
      disableClose: true,
    });

    const result: Role | null = await firstValueFrom(dialogRef.afterClosed());
    if (!result) return;
    await this.vm.load();
  }
}
