import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-role',
  standalone: true,
  imports: [],
  templateUrl: './role.html',
  styleUrl: './role.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Role {}
