import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  input,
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
import { FormErrorPipe } from 'app/shared/pipes/form-error.pipe';
import { SafeHtmlPipe } from 'app/shared/pipes/safe-html.pipe';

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
    FormErrorPipe,
    SafeHtmlPipe,
  ],
})
export class StepRequestComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);

  readonly vm = inject(StepRequestViewModel);
  readonly viewMode = input(false);

  descriptionHasHtml(): boolean {
    return /<[^>]+>/.test(this.vm.form.controls.description.value ?? '');
  }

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

  onDependencyChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value) {
      void this.vm.loadProcessTypes(Number(value));
    } else {
      this.vm.processTypes.set([]);
      this.vm.form.controls.classificationType.setValue('');
    }
  }

  onRequesterTypeChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.notifyKindChange(value);
  }

  private notifyKindChange(value: string): void {
    const kind = this.KIND_MAP[value] ?? null;
    if (kind) this.requesterTypeChange.emit(kind);
  }
}
