import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-module',
  imports: [],
  standalone: true,
  templateUrl: './module.html',
  styleUrl: './module.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Module {}
