import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ExpandField } from 'app/features/correspondence/_shared/domain/table-config';

@Component({
  selector: 'app-correspondence-detail',
  standalone: true,
  templateUrl: './correspondence-detail.component.html',
  styleUrl: './correspondence-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CorrespondenceDetailComponent {
  fields = input.required<ExpandField[]>();
}
