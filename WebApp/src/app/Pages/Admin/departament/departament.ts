import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-departament',
  standalone: true,
  imports: [],
  templateUrl: './departament.html',
  styleUrl: './departament.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Departament {}
