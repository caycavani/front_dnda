import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { UserCreateModalComponent } from '../../Security/user/components/user-create/user-create-modal.component';
import { UserRolesModalComponent } from '../../Security/user/components/user-roles/user-roles-modal.component';
import { UserFilterField } from '../../Security/user/constants/user.constants';
import { UserModel } from '../../Security/user/models/user.model';
import { UserService } from '../../Security/user/services/user.service';
import { Dialog } from '@angular/cdk/dialog';
import { CorrespondenceService } from './services/correspondence.service';
import { CorrespondenceModel } from '../models/correspondence.moodel';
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
 correspondenceData = signal<CorrespondenceModel[]>([]);

ngOnInit() {
  this.correspondenceService.getAll().subscribe((d) => (this.correspondenceData.set(d)));
}

 
  //queryMap: Record<UserFilterField, (value: string) => Observable<UserModel | UserModel[]>> = {
  //  id: (v) => this.userService.getById(Number(v)),
  //  username: (v) => this.userService.getById(Number(v)),
  //  email: (v) => this.userService.getById(Number(v)),
  //  fullname: (v) => this.userService.getById(Number(v)),
  //  status: (v) => this.userService.getById(Number(v)),
  //};

  //setFilterFieldEvent(event: Event) {
  //  const value = (event.target as HTMLSelectElement).value;
  //  this.filters.setField(value as UserFilterField);
  //}
  
  //onDelete(id: number) {
  //  if (!confirm('¿Seguro que deseas eliminar este usuario?')) return;

  //  this.userService.delete(id).subscribe({
  //    next: () => {
  //      const updated = this.data().map((u) => (u.id === id ? { ...u, status: 'Inactive' } : u));

  //      this.data.set([...updated]);
  //      alert('Usuario inactivado correctamente');
  //    },

  //    error: (err) => {
  //      const msg = err?.error || 'Ocurrió un error inesperado.';
  //      alert(msg);
  //    },
  //  });
  //}

  // openCreateModal() {
  //   const dialogRef = this.dialog.open<CorrespondenceModel>(CorrespondenceCreate);

  //   dialogRef.closed.subscribe((created) => {
  //     if (!created) return;

  //     alert('Radicado creado correctamente');
  
  //     this.correspondenceData.update(list => [
  //     created,
  //     ...list
  //   ]);


  //   });
  // }



   



   }

