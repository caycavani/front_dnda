import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  signal,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { StepAttachmentsViewModel } from 'app/features/correspondence/entries/application/view-models/step-attachments.viewmodel';

@Component({
  standalone: true,
  selector: 'app-step-attachments',
  templateUrl: './step-attachments.component.html',
  styleUrl: './step-attachments.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    DecimalPipe,
  ],
})
export class StepAttachmentsComponent {
  readonly vm = inject(StepAttachmentsViewModel);
  private readonly cdr = inject(ChangeDetectorRef);
  adding = signal(false);

  displayedColumns = ['name', 'size', 'actions'];

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.adding.set(true);
    this.cdr.markForCheck();

    // espera que el archivo se lea completamente + 2 segundos extra
    await this.readFile(file);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    this.vm.addFile(file, 1);
    this.adding.set(false);
    this.cdr.markForCheck();
    input.value = '';
  }

  private readFile(file: File): Promise<void> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve();
      reader.readAsArrayBuffer(file);
    });
  }
}
