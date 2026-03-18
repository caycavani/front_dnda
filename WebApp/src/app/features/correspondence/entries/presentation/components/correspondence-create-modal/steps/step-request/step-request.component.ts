import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnInit,
  output,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { StepRequestViewModel } from 'app/features/correspondence/entries/application/view-models/step-request.viewmodel';
import { RequesterKind } from 'app/features/correspondence/entries/domain/entities/applicant';

@Component({
  standalone: true,
  selector: 'app-step-request',
  templateUrl: './step-request.component.html',
  styleUrl: './step-request.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatOptionModule,
  ],
})
export class StepRequestComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);

  readonly vm = inject(StepRequestViewModel);

  requesterTypeChange = output<RequesterKind>();

  private readonly KIND_MAP: Record<string, RequesterKind> = {
    '1': 'natural',
    '2': 'legal',
    '3': 'anonymous',
  };

  ngOnInit(): void {
    void this.vm.initialize();
    this.vm.form.statusChanges.subscribe(() => this.cdr.markForCheck());
  }

  onRequesterTypeChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.notifyKindChange(value);
    this.handleQualitiesLoad(value);
  }

  private notifyKindChange(value: string): void {
    const kind = this.KIND_MAP[value] ?? null;
    if (kind) this.requesterTypeChange.emit(kind);
  }

  private handleQualitiesLoad(value: string): void {
    if (!value) {
      this.vm.representativeQualities.set([]);
      this.vm.form.controls.representativeQuality.setValue('');
      this.vm.form.controls.representativeQuality.enable();
      return;
    }
    void this.vm.loadRepresentativeQualities(Number(value), value === '3');
  }
}
