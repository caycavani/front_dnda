import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-my-box',
  imports: [],
  standalone: true,
  templateUrl: './my-box.html',
  styleUrl: './my-box.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyBox {}
