import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-municipality',
  standalone: true,
  imports: [],
  templateUrl: './municipality.html',
  styleUrl: './municipality.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Municipality {}
